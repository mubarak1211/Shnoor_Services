
const pool = require("../config/db");

const getProviderSchedule = async (provider_id, month) => {
    const appointmentsQuery = `
        SELECT
            a.id,
            a.customer_id,
            a.provider_id,
            a.provider_service_id,
            a.token_number AS token,
            a.appointment_start,
            a.appointment_end,
            a.status,
            a.customer_note,
            a.cancellation_reason,
            a.created_at,
            u.full_name AS customer_name,
            u.email AS customer_email,
            u.phone AS customer_phone,
            COALESCE(s.name, 'Provider appointment') AS service_name,
            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'YYYY-MM-DD'
            ) AS appointment_date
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
            AND a.appointment_start >= (
                $2::date::timestamp AT TIME ZONE 'Asia/Kolkata'
            )
            AND a.appointment_start < (
                ($2::date + INTERVAL '1 month')::timestamp
                AT TIME ZONE 'Asia/Kolkata'
            )
        ORDER BY a.appointment_start ASC
    `;

    const unavailableQuery = `
        SELECT
            id,
            TO_CHAR(
                start_at AT TIME ZONE 'Asia/Kolkata',
                'YYYY-MM-DD'
            ) AS date,
            reason
        FROM provider_unavailability
        WHERE provider_id = $1
            AND start_at < (
                ($2::date + INTERVAL '1 month')::timestamp
                AT TIME ZONE 'Asia/Kolkata'
            )
            AND end_at > (
                $2::date::timestamp AT TIME ZONE 'Asia/Kolkata'
            )
        ORDER BY start_at ASC
    `;

    const [appointmentsResult, unavailableResult] = await Promise.all([
        pool.query(appointmentsQuery, [provider_id, `${month}-01`]),
        pool.query(unavailableQuery, [provider_id, `${month}-01`])
    ]);

    return {
        appointments: appointmentsResult.rows,
        unavailableDates: unavailableResult.rows
    };
};

const getProviderDashboard = async (providerId) => {
    const statsQuery = `
        WITH today AS (
            SELECT
                (
                    date_trunc(
                        'day',
                        CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
                    )
                ) AT TIME ZONE 'Asia/Kolkata' AS start_time,

                (
                    date_trunc(
                        'day',
                        CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
                    ) + INTERVAL '1 day'
                ) AT TIME ZONE 'Asia/Kolkata' AS end_time
        )
        SELECT
            COUNT(*) FILTER (
                WHERE a.appointment_start >= t.start_time
                AND a.appointment_start < t.end_time
            ) AS today_appointments,

            COUNT(*) FILTER (
                WHERE a.appointment_start >= CURRENT_TIMESTAMP
                AND a.status IN ('PENDING', 'CONFIRMED')
            ) AS upcoming_appointments,

            COUNT(*) FILTER (
                WHERE a.status = 'COMPLETED'
            ) AS completed_appointments,

            COUNT(*) FILTER (
                WHERE a.status IN ('CANCELLED', 'REJECTED')
            ) AS cancelled_appointments,

            COUNT(*) FILTER (
                WHERE a.appointment_start >= t.start_time
                AND a.appointment_start < t.end_time
                AND a.status = 'COMPLETED'
            ) AS today_completed,

            COUNT(*) FILTER (
                WHERE a.appointment_start >= t.start_time
                AND a.appointment_start < t.end_time
                AND a.status = 'PENDING'
            ) AS today_pending

        FROM appointments a
        CROSS JOIN today t
        WHERE a.provider_id = $1
    `;

    const appointmentsQuery = `
        SELECT
            a.id,
            a.token_number AS token,
            a.appointment_start,
            a.appointment_end,
            a.status,
            a.customer_note,
            u.full_name AS customer_name,
            COALESCE(s.name, 'Provider appointment') AS service_name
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
            AND a.status IN ('PENDING', 'CONFIRMED')
            AND a.appointment_start >= (
                date_trunc(
                    'day',
                    CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
                ) AT TIME ZONE 'Asia/Kolkata'
            )
            AND a.appointment_start < (
                (
                    date_trunc(
                        'day',
                        CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
                    ) + INTERVAL '1 day'
                ) AT TIME ZONE 'Asia/Kolkata'
            )
        ORDER BY a.appointment_start ASC
        LIMIT 6
    `;

    const [statsResult, appointmentsResult] = await Promise.all([
        pool.query(statsQuery, [providerId]),
        pool.query(appointmentsQuery, [providerId])
    ]);

    return {
        stats: statsResult.rows[0],
        appointments: appointmentsResult.rows
    };
};

module.exports = {
    getProviderSchedule,
    getProviderDashboard
};
