
const appointmentModel = require("../models/appointment");
const customerModel = require("../models/customer");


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


const getProviderServices = async (req, res) => {
    try {
        const providerId = Number(req.params.providerId);

        if (!Number.isInteger(providerId) || providerId <= 0) {
            return res.status(400).json({
                message: "Invalid provider ID"
            });
        }

        const services = await appointmentModel.getProviderServices(providerId);

        return res.status(200).json({
            message: "Provider services fetched successfully",
            services
        });

    } catch (error) {
        console.error("Get provider services error:", error);

        return res.status(500).json({
            message: "Failed to fetch provider services"
        });
    }
};


const getAvailableSlots = async (req, res) => {
    try {
        const providerServiceId = Number(req.query.provider_service_id);
        const date = req.query.date;

        if (
            !Number.isInteger(providerServiceId) ||
            providerServiceId <= 0
        ) {
            return res.status(400).json({
                message: "Valid provider_service_id is required"
            });
        }

        if (!date || !isValidDate(date)) {
            return res.status(400).json({
                message: "Valid date in YYYY-MM-DD format is required"
            });
        }

        const slots = await appointmentModel.getAvailableSlots(
            providerServiceId,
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
        const { provider_service_id, appointment_start, customer_note } = req.body;

        const providerServiceId = Number(provider_service_id);

        if (
            !Number.isInteger(providerServiceId) ||
            providerServiceId <= 0
        ) {
            return res.status(400).json({
                message: "Valid provider_service_id is required"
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
            providerServiceId,
            appointment_start,
            customer_note
        );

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

        if (error.message === "INVALID_PROVIDER_SERVICE") {
            return res.status(404).json({
                message: "Provider service not found"
            });
        }

        if (error.message === "INVALID_APPOINTMENT_DATE") {
            return res.status(400).json({
                message: "Invalid appointment date"
            });
        }

        if (error.code === "23503") {
            return res.status(400).json({
                message: "Invalid customer or provider service"
            });
        }

        return res.status(500).json({
            message: "Failed to create appointment"
        });
    }
};


module.exports = {
    getProviderServices,
    getAvailableSlots,
    createAppointment
};
