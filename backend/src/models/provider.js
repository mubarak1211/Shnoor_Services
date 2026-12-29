
const pool = require("../config/db");

const createProvider = async (
    user_id,
    category_id,
    business_name,
    description,
    address,
    city,
    state,
    postal_code
) => {
    const query = `
        INSERT INTO provider_info
        (
            user_id,
            category_id,
            business_name,
            description,
            address,
            city,
            state,
            postal_code
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
    `;

    const result = await pool.query(query, [
        user_id,
        category_id,
        business_name,
        description,
        address,
        city,
        state,
        postal_code
    ]);

    return result.rows[0];
};

const findProviderByUserId = async (user_id) => {
    const query = `
        SELECT
            pi.*,
            u.full_name,
            u.email,
            u.phone,
            sc.name AS category_name
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        JOIN service_categories sc ON pi.category_id = sc.id
        WHERE pi.user_id = $1
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows[0];
};

const findProviderById = async (id) => {
    const query = `
        SELECT
            pi.*,
            u.full_name,
            u.email,
            u.phone,
            sc.name AS category_name
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        JOIN service_categories sc ON pi.category_id = sc.id
        WHERE pi.id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const getAllProviders = async () => {
    const query = `
        SELECT
            pi.*,
            u.full_name,
            u.email,
            u.phone,
            sc.name AS category_name
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        JOIN service_categories sc ON pi.category_id = sc.id
        ORDER BY pi.created_at DESC
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getProvidersByApprovalStatus = async (approval_status) => {
    const query = `
        SELECT
            pi.*,
            u.full_name,
            u.email,
            u.phone,
            sc.name AS category_name
        FROM provider_info pi
        JOIN users u ON pi.user_id = u.id
        JOIN service_categories sc ON pi.category_id = sc.id
        WHERE pi.approval_status = $1
        ORDER BY pi.created_at DESC
    `;

    const result = await pool.query(query, [approval_status]);

    return result.rows;
};

const updateProvider = async (
    user_id,
    business_name,
    description,
    address,
    city,
    state,
    postal_code
) => {
    const query = `
        UPDATE provider_info
        SET business_name = $2,
            description = $3,
            address = $4,
            city = $5,
            state = $6,
            postal_code = $7,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        user_id,
        business_name,
        description,
        address,
        city,
        state,
        postal_code
    ]);

    return result.rows[0];
};

const updateProviderApproval = async (id, approval_status) => {
    const query = `
        UPDATE provider_info
        SET approval_status = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [
        id,
        approval_status
    ]);

    return result.rows[0];
};

module.exports = {
    createProvider,
    findProviderByUserId,
    findProviderById,
    getAllProviders,
    getProvidersByApprovalStatus,
    updateProvider,
    updateProviderApproval
};
