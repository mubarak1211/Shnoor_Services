
const pool = require("../config/db");

const createService = async (
    category_id,
    name,
    description,
    duration_minutes
) => {
    const query = `
        INSERT INTO services
        (category_id, name, description, duration_minutes)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        category_id,
        name,
        description,
        duration_minutes
    ]);

    return result.rows[0];
};

const getAllServices = async () => {
    const query = `
        SELECT
            s.*,
            sc.name AS category_name
        FROM services s
        JOIN service_categories sc ON s.category_id = sc.id
        ORDER BY s.id
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getActiveServices = async () => {
    const query = `
        SELECT
            s.*,
            sc.name AS category_name
        FROM services s
        JOIN service_categories sc ON s.category_id = sc.id
        WHERE s.is_active = TRUE
        AND sc.is_active = TRUE
        ORDER BY s.id
    `;

    const result = await pool.query(query);

    return result.rows;
};

const findServiceById = async (id) => {
    const query = `
        SELECT
            s.*,
            sc.name AS category_name
        FROM services s
        JOIN service_categories sc ON s.category_id = sc.id
        WHERE s.id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const getServicesByCategory = async (category_id) => {
    const query = `
        SELECT *
        FROM services
        WHERE category_id = $1
        ORDER BY id
    `;

    const result = await pool.query(query, [category_id]);

    return result.rows;
};

const updateService = async (
    id,
    category_id,
    name,
    description,
    duration_minutes
) => {
    const query = `
        UPDATE services
        SET category_id = $2,
            name = $3,
            description = $4,
            duration_minutes = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        id,
        category_id,
        name,
        description,
        duration_minutes
    ]);

    return result.rows[0];
};

const toggleServiceStatus = async (id, is_active) => {
    const query = `
        UPDATE services
        SET is_active = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id, is_active]);

    return result.rows[0];
};

module.exports = {
    createService,
    getAllServices,
    getActiveServices,
    findServiceById,
    getServicesByCategory,
    updateService,
    toggleServiceStatus
};
