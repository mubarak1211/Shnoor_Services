const pool = require("../config/db");

const createUnavailability = async (
    provider_id,
    start_at,
    end_at,
    reason
) => {
    const query = `
        INSERT INTO provider_unavailability
        (provider_id, start_at, end_at, reason)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        provider_id,
        start_at,
        end_at,
        reason
    ]);

    return result.rows[0];
};

const getProviderUnavailability = async (provider_id) => {
    const query = `
        SELECT *
        FROM provider_unavailability
        WHERE provider_id = $1
        ORDER BY start_at
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const findUnavailabilityById = async (id) => {
    const query = `
        SELECT *
        FROM provider_unavailability
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const deleteUnavailability = async (id) => {
    const query = `
        DELETE FROM provider_unavailability
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const createUnavailableDate = async (provider_id, date, reason) => {
    const query = `
        INSERT INTO provider_unavailability
        (provider_id, start_at, end_at, reason)
        VALUES (
            $1,
            ($2::date::timestamp AT TIME ZONE 'Asia/Kolkata'),
            (($2::date + INTERVAL '1 day')::timestamp AT TIME ZONE 'Asia/Kolkata'),
            $3
        )
        RETURNING *
    `;

    const result = await pool.query(query, [
        provider_id,
        date,
        reason
    ]);

    return result.rows[0];
};

const deleteProviderUnavailability = async (id, provider_id) => {
    const query = `
        DELETE FROM provider_unavailability
        WHERE id = $1
        AND provider_id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [id, provider_id]);

    return result.rows[0];
};

module.exports = {
    createUnavailability,
    getProviderUnavailability,
    findUnavailabilityById,
    deleteUnavailability,
    createUnavailableDate,
    deleteProviderUnavailability
};