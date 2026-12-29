
const pool = require("../config/db");

const createAvailability = async (provider_id, day_of_week, start_time, end_time) => {
    const query = `
        INSERT INTO provider_availability
        (provider_id, day_of_week, start_time, end_time)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        provider_id,
        day_of_week,
        start_time,
        end_time
    ]);

    return result.rows[0];
};

const getProviderAvailability = async (provider_id) => {
    const query = `
        SELECT *
        FROM provider_availability
        WHERE provider_id = $1
        ORDER BY day_of_week, start_time
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const getActiveProviderAvailability = async (provider_id) => {
    const query = `
        SELECT *
        FROM provider_availability
        WHERE provider_id = $1
        AND is_available = TRUE
        ORDER BY day_of_week, start_time
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const findAvailabilityById = async (id) => {
    const query = `
        SELECT *
        FROM provider_availability
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const updateAvailability = async (
    id,
    day_of_week,
    start_time,
    end_time,
    is_available
) => {
    const query = `
        UPDATE provider_availability
        SET day_of_week = $2,
            start_time = $3,
            end_time = $4,
            is_available = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        id,
        day_of_week,
        start_time,
        end_time,
        is_available
    ]);

    return result.rows[0];
};

const deleteAvailability = async (id) => {
    const query = `
        DELETE FROM provider_availability
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

module.exports = {
    createAvailability,
    getProviderAvailability,
    getActiveProviderAvailability,
    findAvailabilityById,
    updateAvailability,
    deleteAvailability
};
