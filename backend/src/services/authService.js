
const bcrypt = require("bcrypt");
const pool = require("../config/db");
const serviceCategoryModel = require("../models/serviceCategory");

const createUser = async (userData, roleId, profileQuery, profileValues) => {
    const {
        full_name,
        email,
        phone,
        password
    } = userData;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const existingUser = await client.query(
            "SELECT id FROM users WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        if (existingUser.rows.length > 0) {
            throw new Error("Email already registered");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const userResult = await client.query(
            `INSERT INTO users
            (full_name, email, phone, password, role_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, full_name, email, phone, role_id`,
            [
                full_name.trim(),
                email.trim().toLowerCase(),
                phone.trim(),
                hashedPassword,
                roleId
            ]
        );

        const user = userResult.rows[0];

        await client.query(profileQuery, [
            user.id,
            ...profileValues
        ]);

        await client.query("COMMIT");

        return user;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

const registerCustomer = async (userData) => {
    const {
        address,
        city,
        state,
        postal_code
    } = userData;

    return createUser(
        userData,
        3,
        `INSERT INTO customer_info
        (user_id, address, city, state, postal_code)
        VALUES ($1, $2, $3, $4, $5)`,
        [address, city, state, postal_code]
    );
};

const registerProvider = async (userData) => {
    const {
        category_id,
        business_name,
        description,
        address,
        city,
        state,
        postal_code
    } = userData;

    const categoryId = Number(category_id);

    if (!Number.isInteger(categoryId) || categoryId <= 0) {
        throw new Error("Please select a valid service category");
    }

    const category = await serviceCategoryModel.findCategoryById(categoryId);

    if (!category || !category.is_active) {
        throw new Error("Selected service category is unavailable");
    }

    return createUser(
        userData,
        2,
        `INSERT INTO provider_info
        (user_id, category_id, business_name, description,
        address, city, state, postal_code)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
            categoryId,
            business_name?.trim() || null,
            description.trim(),
            address.trim(),
            city.trim(),
            state.trim(),
            postal_code.trim()
        ]
    );
};

const changePassword = async (userId, currentPassword, newPassword) => {
    if (!currentPassword || !newPassword) {
        throw new Error("Please provide both passwords");
    }

    if (newPassword.length < 8) {
        throw new Error("New password must contain at least 8 characters");
    }

    if (currentPassword === newPassword) {
        throw new Error("New password must be different from current password");
    }

    const result = await pool.query(
        "SELECT password FROM users WHERE id = $1",
        [userId]
    );

    if (result.rows.length === 0) {
        throw new Error("User account not found");
    }

    const isPasswordValid = await bcrypt.compare(
        currentPassword,
        result.rows[0].password
    );

    if (!isPasswordValid) {
        throw new Error("Current password is incorrect");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query(
        `UPDATE users
         SET password = $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2`,
        [hashedPassword, userId]
    );

    return true;
};

module.exports = {
    registerCustomer,
    registerProvider,
    changePassword
};
