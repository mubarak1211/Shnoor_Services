const pool = require("../config/db");

const createUser =async(full_name,email,phone,password,role_id)=>{
    const query = 
        `INSERT INTO users (full_name, email, phone, password, role_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, full_name, email, phone, role_id`;

    const result = await pool.query(query, [full_name,email,phone,password,role_id]);
    return result.rows[0];
};

const findUserById = async (id) => {
    const query = `
        SELECT id, full_name, email, phone, role_id
        FROM users
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);
    return result.rows[0];
};

const findUserByEmail =async(email)=>{
    const query = 
        `SELECT * FROM users
        WHERE email = $1`;

    const result = await pool.query(query,[email]);
    return result.rows[0];
};

module.exports={createUser,findUserByEmail,findUserById};
