
const pool = require("../config/db");

const createReview = async (
    appointment_id,
    customer_id,
    provider_id,
    rating,
    comment
) => {
    const query = `
        INSERT INTO reviews
        (appointment_id, customer_id, provider_id, rating, comment)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [
        appointment_id,
        customer_id,
        provider_id,
        rating,
        comment
    ]);

    return result.rows[0];
};

const getProviderReviews = async (provider_id) => {
    const query = `
        SELECT
            r.*,
            u.full_name AS customer_name
        FROM reviews r
        JOIN customer_info ci ON r.customer_id = ci.id
        JOIN users u ON ci.user_id = u.id
        WHERE r.provider_id = $1
        ORDER BY r.created_at DESC
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const getProviderReviewStats = async (provider_id) => {
    const query = `
        SELECT
            COUNT(*) AS total_reviews,
            ROUND(AVG(rating), 1) AS average_rating,
            COUNT(*) FILTER (WHERE rating = 5) AS five_star,
            COUNT(*) FILTER (WHERE rating = 4) AS four_star,
            COUNT(*) FILTER (WHERE rating = 3) AS three_star,
            COUNT(*) FILTER (WHERE rating = 2) AS two_star,
            COUNT(*) FILTER (WHERE rating = 1) AS one_star
        FROM reviews
        WHERE provider_id = $1
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows[0];
};

const findReviewByAppointment = async (appointment_id) => {
    const query = `
        SELECT *
        FROM reviews
        WHERE appointment_id = $1
    `;

    const result = await pool.query(query, [appointment_id]);

    return result.rows[0];
};

const findReviewById = async (id) => {
    const query = `
        SELECT *
        FROM reviews
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const findCompletedAppointmentForCustomer = async (appointment_id, customer_id) => {
    const query = `
        SELECT id, provider_id
        FROM appointments
        WHERE id = $1
          AND customer_id = $2
          AND status = 'COMPLETED'
    `;

    const result = await pool.query(query, [appointment_id, customer_id]);

    return result.rows[0];
};

module.exports = {
    createReview,
    getProviderReviews,
    getProviderReviewStats,
    findReviewByAppointment,
    findReviewById,
    findCompletedAppointmentForCustomer
};
