
const providerModel = require("../models/provider");
const appointmentModel = require("../models/appointment");
const availabilityModel = require("../models/providerAvailability");
const unavailabilityModel = require("../models/providerUnavailability");
const providerScheduleModel = require("../models/providerSchedule");
const reviewModel = require("../models/review");
const activityLogModel = require("../models/activityLog");

const getDashboard = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const dashboard = await providerScheduleModel.getProviderDashboard(
            provider.id
        );

        res.status(200).json({
            success: true,
            message: "Provider dashboard fetched successfully",
            data: {
                provider: {
                    full_name: provider.full_name
                },
                stats: dashboard.stats,
                appointments: dashboard.appointments
            }
        });
    } catch (error) {
        next(error);
    }
};

const getSchedule = async (req, res, next) => {
    try {
        const { month } = req.query;

        if (!month || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid month"
            });
        }

        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const schedule = await providerScheduleModel.getProviderSchedule(
            provider.id,
            month
        );

        res.status(200).json({
            success: true,
            message: "Provider schedule fetched successfully",
            data: {
                appointments: schedule.appointments,
                unavailableDates: schedule.unavailableDates
            }
        });
    } catch (error) {
        next(error);
    }
};

const getAppointments = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const appointments =
            await appointmentModel.getProviderAppointments(provider.id);

        return res.status(200).json({
            success: true,
            message: "Provider appointments fetched successfully",
            data: {
                appointments
            }
        });
    } catch (error) {
        next(error);
    }
};

const updateAppointmentStatus = async (req, res, next, status) => {
    try {
        const appointmentId = Number(req.params.id);

        if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment ID"
            });
        }

        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const appointment =
            await appointmentModel.updateProviderAppointmentStatus(
                appointmentId,
                provider.id,
                status
            );

        activityLogModel.createActivityLog(
            req.user.id,
            status.toLowerCase(),
            `updated an appointment to ${status.toLowerCase()}`,
            "APPOINTMENT",
            appointmentId
        ).catch((error) => console.error("Activity log error:", error));

        return res.status(200).json({
            success: true,
            message: `Appointment ${status.toLowerCase()} successfully`,
            data: {
                appointment
            }
        });
    } catch (error) {
        if (error.message === "APPOINTMENT_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (
            error.message === "INVALID_STATUS_TRANSITION" ||
            error.message === "INVALID_STATUS"
        ) {
            return res.status(409).json({
                success: false,
                message: "This appointment cannot be updated from its current status"
            });
        }

        next(error);
    }
};

const confirmAppointment = (req, res, next) =>
    updateAppointmentStatus(req, res, next, "CONFIRMED");

const rejectAppointment = (req, res, next) =>
    updateAppointmentStatus(req, res, next, "REJECTED");

const completeAppointment = (req, res, next) =>
    updateAppointmentStatus(req, res, next, "COMPLETED");

const cancelAppointment = (req, res, next) =>
    updateAppointmentStatus(req, res, next, "CANCELLED");

const getAvailability = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const [workingDays, unavailableDates] = await Promise.all([
            availabilityModel.getProviderAvailability(provider.id),
            unavailabilityModel.getProviderUnavailability(provider.id)
        ]);

        res.status(200).json({
            success: true,
            message: "Provider availability fetched successfully",
            data: {
                workingDays,
                unavailableDates,
                slotDurationMinutes: provider.slot_duration_minutes
            }
        });
    } catch (error) {
        next(error);
    }
};

const updateAvailability = async (req, res, next) => {
    try {
        const {
            workingDays,
            startTime,
            endTime,
            slotDurationMinutes
        } = req.body;

        if (
            !Array.isArray(workingDays) ||
            !workingDays.every(
                (day) => Number.isInteger(day) && day >= 0 && day <= 6
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid working days"
            });
        }

        if (new Set(workingDays).size !== workingDays.length) {
            return res.status(400).json({
                success: false,
                message: "Duplicate working days are not allowed"
            });
        }

        if (workingDays.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Select at least one working day"
            });
        }

        if (![30, 60].includes(Number(slotDurationMinutes))) {
            return res.status(400).json({
                success: false,
                message: "Appointment duration must be 30 or 60 minutes"
            });
        }

        const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

        if (
            !timePattern.test(startTime || "") ||
            !timePattern.test(endTime || "") ||
            startTime >= endTime
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid working hours"
            });
        }

        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const availability =
            await availabilityModel.replaceProviderAvailability(
                provider.id,
                workingDays,
                startTime,
                endTime,
                Number(slotDurationMinutes)
            );

        res.status(200).json({
            success: true,
            message: "Availability updated successfully",
            data: {
                workingDays: availability
            }
        });
    } catch (error) {
        next(error);
    }
};

const addUnavailableDate = async (req, res, next) => {
    try {
        const { date, reason } = req.body;

        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid unavailable date"
            });
        }

        const selectedDate = new Date(`${date}T00:00:00Z`);

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate.toISOString().slice(0, 10) !== date
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid date"
            });
        }

        const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Kolkata"
        }).format(new Date());

        if (date < today) {
            return res.status(400).json({
                success: false,
                message: "Past dates cannot be marked unavailable"
            });
        }

        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const existingDates =
            await unavailabilityModel.getProviderUnavailability(provider.id);

        const alreadyExists = existingDates.some((item) => {
            const existingDate = new Intl.DateTimeFormat("en-CA", {
                timeZone: "Asia/Kolkata"
            }).format(new Date(item.start_at));

            return existingDate === date;
        });

        if (alreadyExists) {
            return res.status(409).json({
                success: false,
                message: "This date is already marked unavailable"
            });
        }

        const unavailableDate =
            await unavailabilityModel.createUnavailableDate(
                provider.id,
                date,
                reason?.trim() || "Not available"
            );

        res.status(201).json({
            success: true,
            message: "Unavailable date added successfully",
            data: {
                unavailableDate
            }
        });
    } catch (error) {
        next(error);
    }
};

const deleteUnavailableDate = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const deletedDate =
            await unavailabilityModel.deleteProviderUnavailability(
                req.params.id,
                provider.id
            );

        if (!deletedDate) {
            return res.status(404).json({
                success: false,
                message: "Unavailable date not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Unavailable date removed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Provider profile fetched successfully",
            data: {
                provider
            }
        });
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        const {
            full_name,
            email,
            phone,
            business_name,
            description,
            address,
            city,
            state,
            postal_code
        } = req.body;

        if (!full_name?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name, email and phone number are required"
            });
        }

        if (full_name.trim().length < 2 || full_name.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Full name must be between 2 and 100 characters"
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address"
            });
        }

        const phonePattern = /^[0-9+\-\s()]{7,20}$/;

        if (!phonePattern.test(phone.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid phone number"
            });
        }

        if (business_name && business_name.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: "Business name cannot exceed 150 characters"
            });
        }

        if (description && description.trim().length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Business description cannot exceed 1000 characters"
            });
        }

        if (postal_code && !/^[0-9]{6}$/.test(postal_code.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid 6-digit postal code"
            });
        }

        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const updatedProvider =
            await providerModel.updateProviderProfile(req.user.id, {
                full_name: full_name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                business_name: business_name?.trim() || "",
                description: description?.trim() || "",
                address: address?.trim() || "",
                city: city?.trim() || "",
                state: state?.trim() || "",
                postal_code: postal_code?.trim() || ""
            });

        res.status(200).json({
            success: true,
            message: "Provider profile updated successfully",
            data: {
                provider: updatedProvider
            }
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "Email or phone number is already registered"
            });
        }

        if (error.code === "PROVIDER_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        next(error);
    }
};

const getSettings = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Provider settings fetched successfully",
            data: {
                provider: {
                    id: provider.id,
                    user_id: provider.user_id,
                    full_name: provider.full_name,
                    email: provider.email,
                    phone: provider.phone,
                    category_name: provider.category_name,
                    approval_status: provider.approval_status,
                    is_active: provider.is_active
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

const getReviews = async (req, res, next) => {
    try {
        const provider = await providerModel.findProviderByUserId(req.user.id);

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });
        }

        const [reviews, stats] = await Promise.all([
            reviewModel.getProviderReviews(provider.id),
            reviewModel.getProviderReviewStats(provider.id)
        ]);

        return res.status(200).json({
            success: true,
            message: "Provider reviews fetched successfully",
            data: { reviews, stats }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboard,
    getSchedule,
    getAppointments,
    confirmAppointment,
    rejectAppointment,
    completeAppointment,
    cancelAppointment,
    getAvailability,
    updateAvailability,
    addUnavailableDate,
    deleteUnavailableDate,
    getProfile,
    updateProfile,
    getSettings,
    getReviews
};
