
const pool = require("../config/db");

const createNotification = async (
    recipient_user_id,
    appointment_id,
    title,
    message,
    notification_type
) => {
    const query = `
        INSERT INTO notifications
        (
            recipient_user_id,
            appointment_id,
            title,
            message,
            notification_type
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [
        recipient_user_id,
        appointment_id,
        title,
        message,
        notification_type
    ]);

    return result.rows[0];
};

const getUserNotifications = async (recipient_user_id) => {
    const query = `
        SELECT *
        FROM notifications
        WHERE recipient_user_id = $1
        ORDER BY created_at DESC
    `;

    const result = await pool.query(query, [recipient_user_id]);

    return result.rows;
};

const getUnreadNotificationCount = async (recipient_user_id) => {
    const query = `
        SELECT COUNT(*) AS unread_count
        FROM notifications
        WHERE recipient_user_id = $1
        AND is_read = FALSE
    `;

    const result = await pool.query(query, [recipient_user_id]);

    return Number(result.rows[0].unread_count);
};

const markNotificationAsRead = async (id, recipient_user_id) => {
    const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE id = $1
        AND recipient_user_id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [
        id,
        recipient_user_id
    ]);

    return result.rows[0];
};

const markAllNotificationsAsRead = async (recipient_user_id) => {
    const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE recipient_user_id = $1
        AND is_read = FALSE
        RETURNING *
    `;

    const result = await pool.query(query, [recipient_user_id]);

    return result.rows;
};

module.exports = {
    createNotification,
    getUserNotifications,
    getUnreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead
};
