
const pool = require("../config/db");

const addProviderService = async (provider_id, service_id, category_id) => {
    const query = `
        INSERT INTO provider_services
        (provider_id, service_id, category_id)
        VALUES ($1, $2, $3)
        RETURNING *
    `;

    const result = await pool.query(query, [
        provider_id,
        service_id,
        category_id
    ]);

    return result.rows[0];
};

const getProviderServices = async (provider_id) => {
    const query = `
        SELECT
            ps.*,
            s.name AS service_name,
            s.description,
            s.duration_minutes,
            s.is_active AS service_is_active,
            sc.name AS category_name
        FROM provider_services ps
        JOIN services s ON ps.service_id = s.id
        JOIN service_categories sc ON ps.category_id = sc.id
        WHERE ps.provider_id = $1
        ORDER BY ps.id
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const getActiveProviderServices = async (provider_id) => {
    const query = `
        SELECT
            ps.*,
            s.name AS service_name,
            s.description,
            s.duration_minutes,
            sc.name AS category_name
        FROM provider_services ps
        JOIN services s ON ps.service_id = s.id
        JOIN service_categories sc ON ps.category_id = sc.id
        WHERE ps.provider_id = $1
        AND ps.is_active = TRUE
        AND s.is_active = TRUE
        AND sc.is_active = TRUE
        ORDER BY ps.id
    `;

    const result = await pool.query(query, [provider_id]);

    return result.rows;
};

const findProviderService = async (id) => {
    const query = `
        SELECT
            ps.*,
            s.name AS service_name,
            s.description,
            s.duration_minutes,
            sc.name AS category_name
        FROM provider_services ps
        JOIN services s ON ps.service_id = s.id
        JOIN service_categories sc ON ps.category_id = sc.id
        WHERE ps.id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const toggleProviderService = async (id, is_active) => {
    const query = `
        UPDATE provider_services
        SET is_active = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id, is_active]);

    return result.rows[0];
};

const removeProviderService = async (id) => {
    const query = `
        DELETE FROM provider_services
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

module.exports = {
    addProviderService,
    getProviderServices,
    getActiveProviderServices,
    findProviderService,
    toggleProviderService,
    removeProviderService
};
