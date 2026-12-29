const bcrypt = require("bcrypt");
const customerModel = require("../models/customer");

const getDashboard = async (req, res, next) => {
    try {
        const user_id = req.user.id;

        const customer = await customerModel.findCustomerByUserId(user_id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        const [stats, upcomingAppointments, recentActivity] =
            await Promise.all([
                customerModel.getDashboardStats(customer.id),
                customerModel.getUpcomingAppointments(customer.id),
                customerModel.getRecentActivity(customer.id)
            ]);

        res.status(200).json({
            success: true,
            message: "Customer dashboard fetched successfully",
            data: {
                customer: {
                    id: customer.id,
                    full_name: customer.full_name
                },
                stats,
                upcomingAppointments,
                recentActivity
            }
        });

    } catch (error) {
        next(error);
    }
};

const getBookings = async (req, res, next) => {
    try {
        const user_id = req.user.id;

        const customer = await customerModel.findCustomerByUserId(user_id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        const bookings = await customerModel.getCustomerBookings(customer.id);

        res.status(200).json({
            success: true,
            message: "Customer bookings fetched successfully",
            data: {
                bookings
            }
        });

    } catch (error) {
        next(error);
    }
};

const getServices = async (req, res, next) => {
    try {
        const [categories, providers] = await Promise.all([
            customerModel.getActiveServiceCategories(),
            customerModel.getActiveProviders()
        ]);

        res.status(200).json({
            success: true,
            message: "Customer providers fetched successfully",
            data: {
                categories,
                providers
            }
        });

    } catch (error) {
        next(error);
    }
};

const bookAppointment = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Book appointment page accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {
    try {
        const customer = await customerModel.findCustomerByUserId(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer profile fetched successfully",
            data: {
                profile: customer
            }
        });

    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        const { full_name, email, phone } = req.body;

        if (
            !full_name?.trim() ||
            !email?.trim() ||
            !phone?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and phone are required"
            });
        }

        const updatedProfile = await customerModel.updateCustomerProfile(
            req.user.id,
            full_name.trim(),
            email.trim(),
            phone.trim()
        );

        if (!updatedProfile) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: {
                profile: updatedProfile
            }
        });

    } catch (error) {
        next(error);
    }
};

const getSettings = async (req, res, next) => {
    try {
        const settings = await customerModel.getCustomerSettings(req.user.id);

        if (!settings) {
            return res.status(404).json({
                success: false,
                message: "Customer account not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer settings fetched successfully",
            data: {
                settings
            }
        });

    } catch (error) {
        next(error);
    }
};

const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required"
            });
        }

        if (typeof newPassword !== "string" || newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 8 characters"
            });
        }

        const user = await customerModel.findCustomerPassword(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Customer account not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        const isSamePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (isSamePassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from your current password"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await customerModel.updateCustomerPassword(
            req.user.id,
            hashedPassword
        );

        res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboard,
    getBookings,
    getServices,
    bookAppointment,
    getProfile,
    updateProfile,
    getSettings,
    changePassword
};