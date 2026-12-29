const pool = require("../config/db");

const createUser = async (
    full_name,
    email,
    phone,
    password,
    role_id
) => {
    const query = `
        INSERT INTO users
        (full_name, email, phone, password, role_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, full_name, email, phone, role_id, created_at
    `;

    const result = await pool.query(query, [
        full_name,
        email,
        phone,
        password,
        role_id
    ]);

    return result.rows[0];
};

const findUserById = async (id) => {
    const query = `
        SELECT
            id,
            full_name,
            email,
            phone,
            role_id,
            is_active,
            created_at
        FROM users
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

const findUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

const getAllUsers = async () => {
    const query = `
        SELECT
            id,
            full_name,
            email,
            phone,
            role_id,
            is_active,
            created_at
        FROM users
        ORDER BY created_at DESC
    `;

    const result = await pool.query(query);

    return result.rows;
};

const getUsersByRole = async (role_id) => {
    const query = `
        SELECT
            id,
            full_name,
            email,
            phone,
            role_id,
            is_active,
            created_at
        FROM users
        WHERE role_id = $1
        ORDER BY created_at DESC
    `;

    const result = await pool.query(query, [role_id]);

    return result.rows;
};

const updateUser = async (id, full_name, email, phone) => {
    const query = `
        UPDATE users
        SET full_name = $2,
            email = $3,
            phone = $4
        WHERE id = $1
        RETURNING id, full_name, email, phone, role_id, is_active
    `;

    const result = await pool.query(query, [
        id,
        full_name,
        email,
        phone
    ]);

    return result.rows[0];
};

const updateUserStatus = async (id, is_active) => {
    const query = `
        UPDATE users
        SET is_active = $2
        WHERE id = $1
        RETURNING id, full_name, email, phone, role_id, is_active
    `;

    const result = await pool.query(query, [id, is_active]);

    return result.rows[0];
};

module.exports = {
    createUser,
    findUserById,
    findUserByEmail,
    getAllUsers,
    getUsersByRole,
    updateUser,
    updateUserStatus
};
