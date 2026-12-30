
const appointmentModel = require("../models/appointment");
const customerModel = require("../models/customer");
const activityLogModel = require("../models/activityLog");


const isValidDate = (date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsedDate = new Date(`${date}T00:00:00Z`);

    return (
        !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === date
    );
};


const getAvailableSlots = async (req, res) => {
    try {
        const providerId = Number(req.query.provider_id);
        const date = req.query.date;

        if (
            !Number.isInteger(providerId) ||
            providerId <= 0
        ) {
            return res.status(400).json({
                message: "Valid provider_id is required"
            });
        }

        if (!date || !isValidDate(date)) {
            return res.status(400).json({
                message: "Valid date in YYYY-MM-DD format is required"
            });
        }

        const slots = await appointmentModel.getAvailableSlots(
            providerId,
            date
        );

        return res.status(200).json({
            message: "Available slots fetched successfully",
            slots
        });

    } catch (error) {
        console.error("Get available slots error:", error);

        return res.status(500).json({
            message: "Failed to fetch available slots"
        });
    }
};


const createAppointment = async (req, res) => {
    try {
        const { provider_id, appointment_start, customer_note } = req.body;

        const providerId = Number(provider_id);

        if (
            !Number.isInteger(providerId) ||
            providerId <= 0
        ) {
            return res.status(400).json({
                message: "Valid provider_id is required"
            });
        }

        if (
            !appointment_start ||
            typeof appointment_start !== "string" ||
            Number.isNaN(Date.parse(appointment_start))
        ) {
            return res.status(400).json({
                message: "Valid appointment_start is required"
            });
        }

        if (
            customer_note !== undefined &&
            customer_note !== null &&
            typeof customer_note !== "string"
        ) {
            return res.status(400).json({
                message: "Customer note must be a string"
            });
        }

        const customer = await customerModel.findCustomerByUserId(req.user.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer profile not found"
            });
        }

        const appointment = await appointmentModel.createAppointment(
            customer.id,
            providerId,
            appointment_start,
            customer_note
        );

        activityLogModel.createActivityLog(
            req.user.id,
            "BOOKING",
            "requested a new appointment",
            "APPOINTMENT",
            appointment.id
        ).catch((error) => console.error("Activity log error:", error));

        return res.status(201).json({
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        console.error("Create appointment error:", error);

        if (error.message === "SLOT_UNAVAILABLE") {
            return res.status(409).json({
                message: "This appointment slot is no longer available. Please select another slot."
            });
        }

        if (error.message === "INVALID_PROVIDER") {
            return res.status(404).json({
                message: "Provider not found or unavailable"
            });
        }

        if (error.message === "INVALID_APPOINTMENT_DATE") {
            return res.status(400).json({
                message: "Invalid appointment date"
            });
        }

        if (error.code === "23503") {
            return res.status(400).json({
                message: "Invalid customer or provider"
            });
        }

        return res.status(500).json({
            message: "Failed to create appointment"
        });
    }
};


module.exports = {
    getAvailableSlots,
    createAppointment
};
