const pool = require("../config/db");

const createAvailability = async (
    provider_id,
    day_of_week,
    start_time,
    end_time
) => {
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

const replaceProviderAvailability = async (
    provider_id,
    workingDays,
    start_time,
    end_time,
    slot_duration_minutes
) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query(
            `
            UPDATE provider_info
            SET slot_duration_minutes = $2,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
            `,
            [provider_id, slot_duration_minutes]
        );

        await client.query(
            `DELETE FROM provider_availability WHERE provider_id = $1`,
            [provider_id]
        );

        for (const day of workingDays) {
            await client.query(
                `
                INSERT INTO provider_availability
                (provider_id, day_of_week, start_time, end_time, is_available)
                VALUES ($1, $2, $3, $4, TRUE)
                `,
                [provider_id, day, start_time, end_time]
            );
        }

        await client.query("COMMIT");

        return await getProviderAvailability(provider_id);

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};

module.exports = {
    createAvailability,
    getProviderAvailability,
    getActiveProviderAvailability,
    findAvailabilityById,
    updateAvailability,
    deleteAvailability,
    replaceProviderAvailability
};
