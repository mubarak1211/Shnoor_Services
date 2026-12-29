const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const bcrypt = require("bcrypt");
const userModel = require("./models/User");
const pool = require("./config/db");

const createAdmin = async () => {
    try {
        if (!process.env.DB_PASSWORD) {
            throw new Error("DB_PASSWORD is not loaded from backend/.env");
        }

        const ADMIN_NAME = "boss";
        const ADMIN_EMAIL = "boss@gmail.com";
        const ADMIN_PHONE = "1234567890";
        const ADMIN_PASSWORD = "boss";

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        const admin = await userModel.createUser(
            ADMIN_NAME,
            ADMIN_EMAIL,
            ADMIN_PHONE,
            hashedPassword,
            1
        );

        console.log("Admin account created successfully!");
        console.log("Admin email:", admin.email);

    } catch (error) {
        console.error("Error creating Admin:", error.message);
    } finally {
        await pool.end();
    }
};

createAdmin();
