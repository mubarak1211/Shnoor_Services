const pool = require("../config/db");

const getAvailableSlots = async (providerId, date, db = pool) => {
    const query = `
        WITH selected_provider AS (
            SELECT
                pi.id AS provider_id,
                pi.slot_duration_minutes AS slot_minutes
            FROM provider_info pi
            JOIN users u ON pi.user_id = u.id
            JOIN service_categories sc ON pi.category_id = sc.id
            WHERE pi.id = $1
              AND pi.approval_status = 'APPROVED'
              AND pi.is_active = TRUE
              AND u.is_active = TRUE
              AND sc.is_active = TRUE
        ),

        working_hours AS (
            SELECT
                pa.start_time,
                pa.end_time,
                selected_provider.slot_minutes,
                selected_provider.provider_id
            FROM provider_availability pa
            CROSS JOIN selected_provider
            WHERE pa.provider_id = selected_provider.provider_id
              AND pa.day_of_week = EXTRACT(DOW FROM $2::date)
              AND pa.is_available = TRUE
        ),

        slots AS (
            SELECT
                gs.slot_start,
                gs.slot_start +
                    make_interval(mins => wh.slot_minutes) AS slot_end,
                wh.provider_id
            FROM working_hours wh
            CROSS JOIN LATERAL generate_series(
                (($2::date + wh.start_time) AT TIME ZONE 'Asia/Kolkata'),
                (
                    ($2::date + wh.end_time) AT TIME ZONE 'Asia/Kolkata'
                    - make_interval(mins => wh.slot_minutes)
                ),
                make_interval(mins => wh.slot_minutes)
            ) AS gs(slot_start)
        )

        SELECT
            slots.slot_start,
            slots.slot_end
        FROM slots
        WHERE slots.slot_start > CURRENT_TIMESTAMP

          AND NOT EXISTS (
              SELECT 1
              FROM provider_unavailability pu
              WHERE pu.provider_id = slots.provider_id
                AND tstzrange(pu.start_at, pu.end_at, '[)')
                    && tstzrange(
                        slots.slot_start,
                        slots.slot_end,
                        '[)'
                    )
          )

          AND NOT EXISTS (
              SELECT 1
              FROM appointments a
              WHERE a.provider_id = slots.provider_id
                AND a.status IN ('PENDING', 'CONFIRMED')
                AND tstzrange(
                    a.appointment_start,
                    a.appointment_end,
                    '[)'
                ) && tstzrange(
                    slots.slot_start,
                    slots.slot_end,
                    '[)'
                )
          )

        ORDER BY slots.slot_start
    `;

    const result = await db.query(query, [providerId, date]);

    return result.rows;
};


const createAppointment = async (
    customerId,
    providerId,
    appointmentStart,
    customerNote
) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const providerQuery = `
            SELECT
                pi.id AS provider_id
            FROM provider_info pi
            JOIN users u ON pi.user_id = u.id
            JOIN service_categories sc ON pi.category_id = sc.id
            WHERE pi.id = $1
              AND pi.approval_status = 'APPROVED'
              AND pi.is_active = TRUE
              AND u.is_active = TRUE
              AND sc.is_active = TRUE
            FOR UPDATE OF pi
        `;

        const providerResult = await client.query(providerQuery, [
            providerId
        ]);

        if (providerResult.rows.length === 0) {
            throw new Error("INVALID_PROVIDER");
        }

        const requestedStart = new Date(appointmentStart);

        if (Number.isNaN(requestedStart.getTime())) {
            throw new Error("INVALID_APPOINTMENT_DATE");
        }

        const dateQuery = `
            SELECT
                ($1::timestamptz AT TIME ZONE 'Asia/Kolkata')::date
                AS appointment_date
        `;

        const dateResult = await client.query(dateQuery, [
            requestedStart.toISOString()
        ]);

        const appointmentDate = dateResult.rows[0].appointment_date;

        const availableSlots = await getAvailableSlots(
            providerId,
            appointmentDate,
            client
        );

        const selectedSlot = availableSlots.find((slot) =>
            new Date(slot.slot_start).getTime() === requestedStart.getTime()
        );

        if (!selectedSlot) {
            throw new Error("SLOT_UNAVAILABLE");
        }

        // Generate the next token for this provider and appointment date.
        const tokenQuery = `
            INSERT INTO provider_daily_tokens (
                provider_id,
                appointment_date,
                last_token_number
            )
            VALUES ($1, $2, 1)

            ON CONFLICT (provider_id, appointment_date)
            DO UPDATE SET
                last_token_number =
                    provider_daily_tokens.last_token_number + 1

            RETURNING last_token_number
        `;

        const tokenResult = await client.query(tokenQuery, [
            providerId,
            appointmentDate
        ]);

        const tokenNumber = tokenResult.rows[0].last_token_number;

        const insertQuery = `
            INSERT INTO appointments (
                customer_id,
                provider_id,
                provider_service_id,
                appointment_date,
                token_number,
                appointment_start,
                appointment_end,
                status,
                customer_note
            )
            VALUES ($1, $2, NULL, $3, $4, $5, $6, 'PENDING', $7)
            RETURNING *
        `;

        const appointmentResult = await client.query(insertQuery, [
            customerId,
            providerId,
            appointmentDate,
            tokenNumber,
            selectedSlot.slot_start,
            selectedSlot.slot_end,
            customerNote?.trim() || null
        ]);

        await client.query("COMMIT");

        return appointmentResult.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");

        if (error.code === "23P01") {
            throw new Error("SLOT_UNAVAILABLE");
        }

        throw error;

    } finally {
        client.release();
    }
};


const getProviderAppointments = async (providerId) => {
    const query = `
        SELECT
            a.id,
            a.customer_id,
            a.provider_id,
            a.provider_service_id,
            a.appointment_date,
            a.token_number AS token,
            a.appointment_start,
            a.appointment_end,
            a.status,
            a.customer_note,
            a.cancellation_reason,

            u.full_name AS name,
            u.email,
            u.phone,

            COALESCE(s.name, 'Provider appointment') AS service,

            CONCAT(
                ROUND(
                    EXTRACT(
                        EPOCH FROM (
                            a.appointment_end - a.appointment_start
                        )
                    ) / 60
                ),
                ' mins'
            ) AS duration,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'YYYY-MM-DD'
            ) AS date,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'HH12:MI AM'
            ) AS time

        FROM appointments a

        JOIN customer_info ci
            ON a.customer_id = ci.id

        JOIN users u
            ON ci.user_id = u.id

        LEFT JOIN provider_services ps
            ON a.provider_service_id = ps.id
            AND a.provider_id = ps.provider_id

        LEFT JOIN services s
            ON ps.service_id = s.id

        WHERE a.provider_id = $1

        ORDER BY a.appointment_start DESC
    `;

    const result = await pool.query(query, [providerId]);

    return result.rows;
};


const updateProviderAppointmentStatus = async (
    appointmentId,
    providerId,
    newStatus
) => {
    const allowedTransitions = {
        CONFIRMED: "PENDING",
        REJECTED: "PENDING",
        COMPLETED: "CONFIRMED",
        CANCELLED: "CONFIRMED"
    };

    const expectedStatus = allowedTransitions[newStatus];

    if (!expectedStatus) {
        throw new Error("INVALID_STATUS");
    }

    const query = `
        UPDATE appointments
        SET
            status = $3,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
          AND provider_id = $2
          AND status = $4
        RETURNING *
    `;

    const result = await pool.query(query, [
        appointmentId,
        providerId,
        newStatus,
        expectedStatus
    ]);

    if (result.rowCount > 0) {
        return result.rows[0];
    }

    const existingQuery = `
        SELECT id, status
        FROM appointments
        WHERE id = $1
          AND provider_id = $2
    `;

    const existingResult = await pool.query(existingQuery, [
        appointmentId,
        providerId
    ]);

    if (existingResult.rowCount === 0) {
        throw new Error("APPOINTMENT_NOT_FOUND");
    }

    throw new Error("INVALID_STATUS_TRANSITION");
};


module.exports = {
    getAvailableSlots,
    createAppointment,
    getProviderAppointments,
    updateProviderAppointmentStatus
};
