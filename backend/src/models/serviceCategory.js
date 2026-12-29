const pool = require("../config/db");

const createCategory = async (name, description) => {
    const query = `
        INSERT INTO service_categories
        (name, description)
        VALUES ($1, $2)
        RETURNING *
    `;

    const result = await pool.query(query, [name, description]);

    return result.rows[0];
};

const getAllCategories = async () => {
    const query = `
        SELECT *
        FROM service_categories
        ORDER BY id
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getActiveCategories = async () => {
    const query = `
        SELECT
            id,
            name,
            description,
            is_active
        FROM service_categories
        WHERE is_active = TRUE
        ORDER BY name
    `;

    const result = await pool.query(query);

    return result.rows;
};

const findCategoryById = async (id) => {
    const query = `
        SELECT *
        FROM service_categories
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const updateCategory = async (id, name, description) => {
    const query = `
        UPDATE service_categories
        SET
            name = $2,
            description = $3,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        id,
        name,
        description
    ]);

    return result.rows[0];
};

const toggleCategoryStatus = async (id, is_active) => {
    const query = `
        UPDATE service_categories
        SET
            is_active = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id, is_active]);

    return result.rows[0];
};

module.exports = {
    createCategory,
    getAllCategories,
    getActiveCategories,
    findCategoryById,
    updateCategory,
    toggleCategoryStatus
};