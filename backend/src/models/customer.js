
const pool = require("../config/db");

const createCustomer = async (user_id, address, city, state, postal_code) => {
    const query = `
        INSERT INTO customer_info
        (user_id, address, city, state, postal_code)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [
        user_id,
        address,
        city,
        state,
        postal_code
    ]);

    return result.rows[0];
};

const findCustomerByUserId = async (user_id) => {
    const query = `
        SELECT
            ci.*,
            u.full_name,
            u.email,
            u.phone,
            u.created_at AS registered_at
        FROM customer_info ci
        JOIN users u ON ci.user_id = u.id
        WHERE ci.user_id = $1
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows[0];
};

const findCustomerById = async (id) => {
    const query = `
        SELECT
            ci.*,
            u.full_name,
            u.email,
            u.phone
        FROM customer_info ci
        JOIN users u ON ci.user_id = u.id
        WHERE ci.id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const getAllCustomers = async () => {
    const query = `
        SELECT
            ci.*,
            u.full_name,
            u.email,
            u.phone,
            u.created_at AS registered_at
        FROM customer_info ci
        JOIN users u ON ci.user_id = u.id
        ORDER BY u.created_at DESC
    `;

    const result = await pool.query(query);

    return result.rows;
};

const updateCustomer = async (user_id, address, city, state, postal_code) => {
    const query = `
        UPDATE customer_info
        SET address = $2,
            city = $3,
            state = $4,
            postal_code = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        user_id,
        address,
        city,
        state,
        postal_code
    ]);

    return result.rows[0];
};

const updateCustomerProfile = async (user_id, full_name, email, phone) => {
    const query = `
        UPDATE users
        SET
            full_name = $2,
            email = $3,
            phone = $4,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        AND role_id = 3
        RETURNING
            id,
            full_name,
            email,
            phone,
            created_at AS registered_at
    `;

    const result = await pool.query(query, [
        user_id,
        full_name,
        email,
        phone
    ]);

    return result.rows[0];
};

const getDashboardStats = async (customer_id) => {
    const query = `
        SELECT
            COUNT(*) FILTER (
                WHERE status IN ('PENDING', 'CONFIRMED')
                AND appointment_start >= CURRENT_TIMESTAMP
            ) AS upcoming,

            COUNT(*) FILTER (
                WHERE status = 'COMPLETED'
            ) AS completed,

            COUNT(*) FILTER (
                WHERE status = 'CANCELLED'
            ) AS cancelled

        FROM appointments
        WHERE customer_id = $1
    `;

    const result = await pool.query(query, [customer_id]);

    return result.rows[0];
};

const getUpcomingAppointments = async (customer_id) => {
    const query = `
        SELECT
            a.id,
            a.appointment_date,
            a.token_number,
            a.appointment_start,
            a.appointment_end,
            a.status,

            pi.business_name,

            pu.full_name AS provider_name,

            COALESCE(s.name, 'Provider appointment') AS service_name,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'DD Mon YYYY'
            ) AS formatted_date,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'HH12:MI AM'
            ) AS formatted_time

        FROM appointments a

        JOIN provider_info pi
            ON a.provider_id = pi.id

        JOIN users pu
            ON pi.user_id = pu.id

        LEFT JOIN provider_services ps
            ON a.provider_service_id = ps.id

        LEFT JOIN services s
            ON ps.service_id = s.id

        WHERE a.customer_id = $1
        AND a.status IN ('PENDING', 'CONFIRMED')
        AND a.appointment_start >= CURRENT_TIMESTAMP

        ORDER BY a.appointment_start ASC
        LIMIT 5
    `;

    const result = await pool.query(query, [customer_id]);

    return result.rows;
};

const getRecentActivity = async (customer_id) => {
    const query = `
        SELECT
            a.id,
            CASE a.status
                WHEN 'PENDING' THEN 'APPOINTMENT_REQUESTED'
                WHEN 'CONFIRMED' THEN 'APPOINTMENT_CONFIRMED'
                WHEN 'COMPLETED' THEN 'APPOINTMENT_COMPLETED'
                WHEN 'CANCELLED' THEN 'APPOINTMENT_CANCELLED'
                WHEN 'REJECTED' THEN 'APPOINTMENT_REJECTED'
            END AS activity_type,
            CONCAT(
                'Appointment with ',
                COALESCE(NULLIF(pi.business_name, ''), pu.full_name),
                ' | Token #',
                a.token_number
            ) AS description,
            a.updated_at AS created_at,
            a.id AS appointment_id
        FROM appointments a
        JOIN provider_info pi
            ON a.provider_id = pi.id
        JOIN users pu
            ON pi.user_id = pu.id
        WHERE a.customer_id = $1
        ORDER BY a.updated_at DESC
        LIMIT 5
    `;

    const result = await pool.query(query, [customer_id]);

    return result.rows;
};

const getCustomerBookings = async (customer_id) => {
    const query = `
        SELECT
            a.id,
            a.appointment_date,
            a.token_number,
            a.appointment_start,
            a.appointment_end,
            a.status,
            a.cancellation_reason,
            a.customer_note,

            COALESCE(
                NULLIF(pi.business_name, ''),
                pu.full_name
            ) AS provider_name,

            pu.full_name AS provider_full_name,

            COALESCE(s.name, 'Provider appointment') AS service_name,

            sc.name AS category_name,
            r.id AS review_id,
            r.rating AS review_rating,
            r.comment AS review_comment,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'DD Mon YYYY'
            ) AS formatted_date,

            TO_CHAR(
                a.appointment_start AT TIME ZONE 'Asia/Kolkata',
                'HH12:MI AM'
            ) AS formatted_time,

            CASE
                WHEN a.status IN ('PENDING', 'CONFIRMED')
                    THEN 'upcoming'
                WHEN a.status = 'COMPLETED'
                    THEN 'completed'
                WHEN a.status IN ('CANCELLED', 'REJECTED')
                    THEN 'cancelled'
                ELSE 'other'
            END AS booking_category

        FROM appointments a

        JOIN provider_info pi
            ON a.provider_id = pi.id

        JOIN users pu
            ON pi.user_id = pu.id

        LEFT JOIN provider_services ps
            ON a.provider_service_id = ps.id

        LEFT JOIN services s
            ON ps.service_id = s.id

        JOIN service_categories sc
            ON pi.category_id = sc.id

        LEFT JOIN reviews r
            ON r.appointment_id = a.id
           AND r.customer_id = a.customer_id

        WHERE a.customer_id = $1

        ORDER BY
            CASE
                WHEN a.status IN ('PENDING', 'CONFIRMED') THEN 0
                ELSE 1
            END,
            a.appointment_start DESC
    `;

    const result = await pool.query(query, [customer_id]);

    return result.rows;
};

const cancelCustomerAppointment = async (customerId, appointmentId) => {
    const updateQuery = `
        UPDATE appointments
        SET
            status = 'CANCELLED',
            cancellation_reason = 'Cancelled by customer',
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
          AND customer_id = $2
          AND status IN ('PENDING', 'CONFIRMED')
          AND appointment_start > CURRENT_TIMESTAMP
        RETURNING id, status, appointment_start, appointment_end, token_number
    `;

    const result = await pool.query(updateQuery, [appointmentId, customerId]);

    if (result.rowCount > 0) {
        return result.rows[0];
    }

    const existingQuery = `
        SELECT id, status
        FROM appointments
        WHERE id = $1
          AND customer_id = $2
    `;
    const existingResult = await pool.query(existingQuery, [
        appointmentId,
        customerId
    ]);

    if (existingResult.rowCount === 0) {
        throw new Error("BOOKING_NOT_FOUND");
    }

    throw new Error("BOOKING_CANNOT_BE_CANCELLED");
};

const getActiveServiceCategories = async () => {
    const query = `
        SELECT
            id,
            name,
            description
        FROM service_categories
        WHERE is_active = TRUE
        ORDER BY name ASC
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getActiveProviders = async () => {
    const query = `
        SELECT
            pi.id,
            pi.business_name,
            pi.description,
            pi.address,
            pi.city,
            pi.state,
            pi.category_id,
            sc.name AS category_name,
            u.full_name,
            u.phone,
            provider_reviews.rating,
            provider_reviews.review_count

        FROM provider_info pi

        JOIN users u
            ON pi.user_id = u.id

        JOIN service_categories sc
            ON pi.category_id = sc.id

        LEFT JOIN LATERAL (
            SELECT
                ROUND(AVG(r.rating)::numeric, 1) AS rating,
                COUNT(*)::integer AS review_count
            FROM reviews r
            WHERE r.provider_id = pi.id
        ) provider_reviews ON TRUE

        WHERE pi.approval_status = 'APPROVED'
        AND pi.is_active = TRUE
        AND sc.is_active = TRUE
        AND u.is_active = TRUE

        ORDER BY
            sc.name ASC,
            pi.business_name ASC
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getCustomerSettings = async (user_id) => {
    const query = `
        SELECT
            u.email,
            u.role_id,
            u.is_active,
            r.name AS role_name
        FROM users u
        JOIN roles r ON u.role_id = r.id
        WHERE u.id = $1
        AND u.role_id = 3
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows[0];
};

const findCustomerPassword = async (user_id) => {
    const query = `
        SELECT password
        FROM users
        WHERE id = $1
        AND role_id = 3
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows[0];
};

const updateCustomerPassword = async (user_id, hashedPassword) => {
    const query = `
        UPDATE users
        SET
            password = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        AND role_id = 3
        RETURNING id
    `;

    const result = await pool.query(query, [
        user_id,
        hashedPassword
    ]);

    return result.rows[0];
};

module.exports = {
    createCustomer,
    findCustomerByUserId,
    findCustomerById,
    getAllCustomers,
    updateCustomer,
    updateCustomerProfile,
    getDashboardStats,
    getUpcomingAppointments,
    getRecentActivity,
    getCustomerBookings,
    cancelCustomerAppointment,
    getActiveServiceCategories,
    getActiveProviders,
    getCustomerSettings,
    findCustomerPassword,
    updateCustomerPassword
};
