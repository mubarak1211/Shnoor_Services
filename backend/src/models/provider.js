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

const updateProviderProfile = async (user_id, profileData) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query(
            `
                UPDATE users
                SET full_name = $2,
                    email = $3,
                    phone = $4,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = $1
            `,
            [
                user_id,
                profileData.full_name,
                profileData.email,
                profileData.phone
            ]
        );

        const providerResult = await client.query(
            `
                UPDATE provider_info
                SET business_name = $2,
                    description = $3,
                    address = $4,
                    city = $5,
                    state = $6,
                    postal_code = $7,
                    updated_at = CURRENT_TIMESTAMP
                WHERE user_id = $1
                RETURNING id
            `,
            [
                user_id,
                profileData.business_name,
                profileData.description,
                profileData.address,
                profileData.city,
                profileData.state,
                profileData.postal_code
            ]
        );

        if (providerResult.rowCount === 0) {
            const error = new Error("Provider profile not found");
            error.code = "PROVIDER_NOT_FOUND";
            throw error;
        }

        const updatedProfile = await client.query(
            `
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
            `,
            [user_id]
        );

        await client.query("COMMIT");

        return updatedProfile.rows[0];
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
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
    updateProviderProfile,
    updateProviderApproval
};