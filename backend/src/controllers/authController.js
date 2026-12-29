
const authService = require("../services/authService");
const serviceCategoryModel = require("../models/serviceCategory");

const getActiveCategories = async (req, res, next) => {
    try {
        const categories = await serviceCategoryModel.getActiveCategories();

        res.status(200).json({
            success: true,
            message: "Active categories fetched successfully",
            categories
        });
    } catch (error) {
        next(error);
    }
};

const registerCustomer = async (req, res) => {
    try {
        const user = await authService.registerCustomer(req.body);

        res.status(201).json({
            success: true,
            message: "Customer registered successfully",
            user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const registerProvider = async (req, res) => {
    try {
        const user = await authService.registerProvider(req.body);

        res.status(201).json({
            success: true,
            message: "Provider registered successfully",
            user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const login = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: req.user.id,
            full_name: req.user.full_name,
            email: req.user.email,
            role_id: req.user.role_id
        }
    });
};

const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user.id,
            full_name: req.user.full_name,
            email: req.user.email,
            role_id: req.user.role_id
        }
    });
};

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        await authService.changePassword(
            req.user.id,
            currentPassword,
            newPassword
        );

        res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Unable to update password"
        });
    }
};

const logout = (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next(error);
        }

        req.session.destroy((error) => {
            if (error) {
                return next(error);
            }

            res.clearCookie("connect.sid", {
                path: "/",
                httpOnly: true,
                secure: process.env.COOKIE_SECURE === "true",
                sameSite: process.env.COOKIE_SAME_SITE || "lax"
            });

            return res.status(200).json({
                success: true,
                message: "Logged out successfully"
            });
        });
    });
};

module.exports = {
    getActiveCategories,
    registerCustomer,
    registerProvider,
    login,
    getMe,
    changePassword,
    logout
};
