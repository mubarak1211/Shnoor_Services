
const pool = require("../config/db");

const getDashboardData = async () => {
    const statsQuery = `
        SELECT
            (SELECT COUNT(*) FROM users) AS total_users,
            (SELECT COUNT(*) FROM customer_info) AS total_customers,
            (SELECT COUNT(*) FROM provider_info) AS total_providers,
            (
                SELECT COUNT(*)
                FROM provider_info
                WHERE approval_status = 'PENDING'
            ) AS pending_providers,
            (
                SELECT COUNT(*)
                FROM provider_info
                WHERE approval_status = 'APPROVED'
            ) AS approved_providers,
            (SELECT COUNT(*) FROM appointments) AS total_appointments
    `;

    const statusQuery = `
        SELECT status, COUNT(*) AS count
        FROM appointments
        GROUP BY status
    `;

    const activityQuery = `
        WITH days AS (
            SELECT generate_series(
                CURRENT_DATE - INTERVAL '6 days',
                CURRENT_DATE,
                INTERVAL '1 day'
            )::date AS date
        ), daily_appointments AS (
            SELECT created_at::date AS date, COUNT(*) AS total
            FROM appointments
            WHERE created_at >= CURRENT_DATE - INTERVAL '6 days'
              AND created_at < CURRENT_DATE + INTERVAL '1 day'
            GROUP BY created_at::date
        )
        SELECT days.date, COALESCE(daily_appointments.total, 0) AS total
        FROM days
        LEFT JOIN daily_appointments USING (date)
        ORDER BY days.date
    `;

    const recentActivitiesQuery = `
        WITH activities AS (
            SELECT
                al.id::text AS id,
                al.activity_type,
                al.description,
                al.entity_type,
                al.entity_id,
                al.created_at,
                COALESCE(u.full_name, 'System') AS user_name
            FROM activity_logs al
            LEFT JOIN users u ON al.user_id = u.id

            UNION ALL

            SELECT
                ('appointment-' || a.id)::text AS id,
                'BOOKING' AS activity_type,
                'booked an appointment' AS description,
                'APPOINTMENT' AS entity_type,
                a.id AS entity_id,
                a.created_at,
                cu.full_name AS user_name
            FROM appointments a
            JOIN customer_info ci ON ci.id = a.customer_id
            JOIN users cu ON cu.id = ci.user_id
            WHERE NOT EXISTS (SELECT 1 FROM activity_logs)

            UNION ALL

            SELECT
                ('review-' || r.id)::text AS id,
                'REVIEW' AS activity_type,
                'left a provider review' AS description,
                'REVIEW' AS entity_type,
                r.id AS entity_id,
                r.created_at,
                cu.full_name AS user_name
            FROM reviews r
            JOIN customer_info ci ON ci.id = r.customer_id
            JOIN users cu ON cu.id = ci.user_id
            WHERE NOT EXISTS (SELECT 1 FROM activity_logs)
        )
        SELECT id, activity_type, description, entity_type, entity_id, created_at, user_name
        FROM activities
        ORDER BY created_at DESC
        LIMIT 5
    `;

    const topProvidersQuery = `
        SELECT
            pi.id,
            u.full_name,
            pi.business_name,
            COUNT(DISTINCT a.id) AS total_appointments,
            COALESCE(
                (
                    SELECT ROUND(AVG(r.rating)::numeric, 1)
                    FROM reviews r
                    WHERE r.provider_id = pi.id
                ),
                0
            ) AS average_rating
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        LEFT JOIN appointments a ON a.provider_id = pi.id
        WHERE pi.approval_status = 'APPROVED'
        GROUP BY pi.id, u.full_name, pi.business_name
        ORDER BY total_appointments DESC
        LIMIT 5
    `;

    const [
        statsResult,
        statusResult,
        activityResult,
        recentActivitiesResult,
        topProvidersResult
    ] = await Promise.all([
        pool.query(statsQuery),
        pool.query(statusQuery),
        pool.query(activityQuery),
        pool.query(recentActivitiesQuery),
        pool.query(topProvidersQuery)
    ]);

    return {
        stats: statsResult.rows[0],
        appointmentStatus: statusResult.rows,
        activityOverview: activityResult.rows,
        recentActivities: recentActivitiesResult.rows,
        topProviders: topProvidersResult.rows
    };
};

const getProviders = async () => {
    const query = `
        SELECT
            pi.id,
            u.full_name,
            u.email,
            u.phone,
            pi.business_name,
            pi.description,
            sc.name AS category,
            pi.address,
            pi.city,
            pi.state,
            pi.postal_code,
            pi.approval_status,
            pi.is_active,
            u.created_at
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        LEFT JOIN service_categories sc ON pi.category_id = sc.id
        ORDER BY u.created_at DESC
    `;

    const result = await pool.query(query);
    return result.rows;
};

const getProviderDetails = async (id) => {
    const providerResult = await pool.query(`
        SELECT pi.id, u.full_name, u.email, u.phone, pi.business_name,
               pi.description, sc.name AS category, pi.address, pi.city,
               pi.state, pi.postal_code, pi.approval_status, pi.is_active,
               u.created_at
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        LEFT JOIN service_categories sc ON pi.category_id = sc.id
        WHERE pi.id = $1
    `, [id]);

    if (!providerResult.rows[0]) return null;

    const reviewsResult = await pool.query(`
        SELECT r.id, r.rating, r.comment, r.created_at,
               u.full_name AS customer_name
        FROM reviews r
        JOIN customer_info ci ON r.customer_id = ci.id
        JOIN users u ON ci.user_id = u.id
        WHERE r.provider_id = $1
        ORDER BY r.created_at DESC
    `, [id]);

    return { ...providerResult.rows[0], reviews: reviewsResult.rows };
};

const updateProviderApproval = async (id, approvalStatus) => {
    const query = `
        UPDATE provider_info
        SET
            approval_status = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING id, approval_status, is_active
    `;

    const result = await pool.query(query, [approvalStatus, id]);

    return result.rows[0] || null;
};

const updateProviderStatus = async (id, isActive) => {
    const query = `
        UPDATE provider_info
        SET
            is_active = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        AND approval_status = 'APPROVED'
        RETURNING id, approval_status, is_active
    `;

    const result = await pool.query(query, [isActive, id]);

    return result.rows[0] || null;
};

const getCategories = async () => {
    const query = `
        SELECT
            id,
            name,
            description,
            created_at
        FROM service_categories
        ORDER BY created_at DESC
    `;

    const result = await pool.query(query);
    return result.rows;
};

const createCategory = async (name, description) => {
    const existingCategory = await pool.query(
        `
        SELECT id
        FROM service_categories
        WHERE LOWER(name) = LOWER($1)
        `,
        [name]
    );

    if (existingCategory.rows.length > 0) {
        const error = new Error("A category with this name already exists");
        error.status = 409;
        throw error;
    }

    const query = `
        INSERT INTO service_categories (name, description)
        VALUES ($1, $2)
        RETURNING id, name, description, created_at
    `;

    const result = await pool.query(query, [name, description]);
    return result.rows[0];
};

const updateCategory = async (id, name, description) => {
    const existingCategory = await pool.query(
        `
        SELECT id
        FROM service_categories
        WHERE LOWER(name) = LOWER($1)
        AND id != $2
        `,
        [name, id]
    );

    if (existingCategory.rows.length > 0) {
        const error = new Error("A category with this name already exists");
        error.status = 409;
        throw error;
    }

    const query = `
        UPDATE service_categories
        SET
            name = $1,
            description = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $3
        RETURNING id, name, description, created_at
    `;

    const result = await pool.query(query, [name, description, id]);
    return result.rows[0];
};

const deleteCategory = async (id) => {
    const query = `
        DELETE FROM service_categories
        WHERE id = $1
        RETURNING id
    `;

    const result = await pool.query(query);
    return result.rows[0];
};

const getCustomers = async () => {
    const query = `
        SELECT
            ci.id,
            u.full_name,
            u.email,
            u.phone,
            ci.address,
            ci.city,
            ci.state,
            ci.postal_code,
            u.is_active,
            u.created_at
        FROM customer_info ci
        JOIN users u ON ci.user_id = u.id
        WHERE u.role_id = 3
        ORDER BY u.created_at DESC
    `;

    const result = await pool.query(query);
    return result.rows;
};

const updateCustomerStatus = async (id, isActive) => {
    const query = `
        UPDATE users
        SET
            is_active = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = (
            SELECT user_id
            FROM customer_info
            WHERE id = $2
        )
        AND role_id = 3
        RETURNING id
    `;

    const result = await pool.query(query, [isActive, id]);

    if (result.rows.length === 0) {
        return null;
    }

    const customerQuery = `
        SELECT
            ci.id,
            u.full_name,
            u.email,
            u.phone,
            ci.address,
            ci.city,
            ci.state,
            ci.postal_code,
            u.is_active,
            u.created_at
        FROM customer_info ci
        JOIN users u ON ci.user_id = u.id
        WHERE ci.id = $1
    `;

    const customerResult = await pool.query(customerQuery, [id]);
    return customerResult.rows[0];
};

const getAppointments = async () => {
    const query = `
        SELECT
            a.id,
            cu.full_name AS customer_name,
            COALESCE(NULLIF(pi.business_name, ''), pu.full_name) AS provider_name,
            COALESCE(s.name, 'Provider appointment') AS service_name,
            a.appointment_start::date AS appointment_date,
            TO_CHAR(a.appointment_start, 'HH12:MI AM')
                || ' - ' ||
            TO_CHAR(a.appointment_end, 'HH12:MI AM') AS appointment_time,
            a.status,
            a.customer_note,
            a.cancellation_reason,
            a.created_at
        FROM appointments a
        JOIN customer_info ci ON a.customer_id = ci.id
        JOIN users cu ON ci.user_id = cu.id
        JOIN provider_info pi ON a.provider_id = pi.id
        JOIN users pu ON pi.user_id = pu.id
        LEFT JOIN provider_services ps ON a.provider_service_id = ps.id
        LEFT JOIN services s ON ps.service_id = s.id
        ORDER BY a.appointment_start DESC
    `;

    const result = await pool.query(query);
    return result.rows;
};

module.exports = {
    getDashboardData,
    getProviders,
    getProviderDetails,
    updateProviderApproval,
    updateProviderStatus,
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCustomers,
    updateCustomerStatus,
    getAppointments
};
