
const pool = require("../config/db");

const createActivityLog = async (user_id, activity_type, description, entity_type, entity_id, metadata = {}) => {
    const query = `
        INSERT INTO activity_logs
        (user_id, activity_type, description, entity_type, entity_id, metadata)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;

    const result = await pool.query(query, [
        user_id,
        activity_type,
        description,
        entity_type,
        entity_id,
        JSON.stringify(metadata)
    ]);

    return result.rows[0];
};

const getAllActivityLogs = async () => {
    const query = `
        SELECT 
            al.*,
            u.full_name,
            u.email
        FROM activity_logs al
        LEFT JOIN users u ON al.user_id = u.id
        ORDER BY al.created_at DESC
    `;

    const result = await pool.query(query);
    return result.rows;
};

const getUserActivityLogs = async (user_id) => {
    const query = `
        SELECT *
        FROM activity_logs
        WHERE user_id = $1
        ORDER BY created_at DESC
    `;

    const result = await pool.query(query, [user_id]);
    return result.rows;
};

module.exports = {
    createActivityLog,
    getAllActivityLogs,
    getUserActivityLogs
};
