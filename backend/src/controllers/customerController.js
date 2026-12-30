const bcrypt = require("bcrypt");
const customerModel = require("../models/customer");
const reviewModel = require("../models/review");
const activityLogModel = require("../models/activityLog");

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

const cancelBooking = async (req, res, next) => {
    try {
        const appointmentId = Number(req.params.id);

        if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment ID"
            });
        }

        const customer = await customerModel.findCustomerByUserId(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        const appointment = await customerModel.cancelCustomerAppointment(
            customer.id,
            appointmentId
        );

        return res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            data: { appointment }
        });
    } catch (error) {
        if (error.message === "BOOKING_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (error.message === "BOOKING_CANNOT_BE_CANCELLED") {
            return res.status(409).json({
                success: false,
                message: "This appointment can no longer be cancelled"
            });
        }

        next(error);
    }
};

const createBookingReview = async (req, res, next) => {
    try {
        const appointmentId = Number(req.params.id);
        const rating = Number(req.body.rating);
        const comment = typeof req.body.comment === "string"
            ? req.body.comment.trim()
            : "";

        if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment ID"
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Choose a rating from 1 to 5 stars"
            });
        }

        if (comment.length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Review comments must be 1000 characters or fewer"
            });
        }

        const customer = await customerModel.findCustomerByUserId(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        const appointment = await reviewModel.findCompletedAppointmentForCustomer(
            appointmentId,
            customer.id
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Only your completed appointments can be reviewed"
            });
        }

        const review = await reviewModel.createReview(
            appointmentId,
            customer.id,
            appointment.provider_id,
            rating,
            comment || null
        );

        activityLogModel.createActivityLog(
            req.user.id,
            "REVIEW",
            "left a provider review",
            "REVIEW",
            review.id
        ).catch((error) => console.error("Activity log error:", error));

        return res.status(201).json({
            success: true,
            message: "Your review was submitted successfully",
            data: { review }
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "You have already reviewed this appointment"
            });
        }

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
    cancelBooking,
    createBookingReview,
    getServices,
    bookAppointment,
    getProfile,
    updateProfile,
    getSettings,
    changePassword
};
