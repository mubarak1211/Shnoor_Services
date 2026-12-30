
const adminModel = require("../models/admin");
const activityLogModel = require("../models/activityLog");

const getDashboard = async (req, res, next) => {
    try {
        const dashboardData = await adminModel.getDashboardData();

        res.status(200).json({
            success: true,
            message: "Dashboard data fetched successfully",
            dashboard: dashboardData
        });
    } catch (error) {
        next(error);
    }
};

const getProviders = async (req, res, next) => {
    try {
        const providers = await adminModel.getProviders();

        res.status(200).json({
            success: true,
            message: "Providers fetched successfully",
            providers
        });
    } catch (error) {
        next(error);
    }
};

const getProviderDetails = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ success: false, message: "Invalid provider ID" });
        }
        const provider = await adminModel.getProviderDetails(id);
        if (!provider) {
            return res.status(404).json({ success: false, message: "Provider not found" });
        }
        return res.status(200).json({ success: true, provider });
    } catch (error) {
        next(error);
    }
};

const updateProviderApproval = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { approval_status } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid provider ID"
            });
        }

        if (!["APPROVED", "REJECTED"].includes(approval_status)) {
            return res.status(400).json({
                success: false,
                message: "Approval status must be APPROVED or REJECTED"
            });
        }

        const provider = await adminModel.updateProviderApproval(
            Number(id),
            approval_status
        );

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider not found"
            });
        }

        activityLogModel.createActivityLog(
            req.user.id,
            "PROVIDER",
            `${approval_status.toLowerCase()} a service provider`,
            "PROVIDER",
            Number(id)
        ).catch((error) => console.error("Activity log error:", error));

        res.status(200).json({
            success: true,
            message: `Provider ${approval_status.toLowerCase()} successfully`,
            provider
        });
    } catch (error) {
        next(error);
    }
};

const updateProviderStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { is_active } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid provider ID"
            });
        }

        if (typeof is_active !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "is_active must be a boolean"
            });
        }

        const provider = await adminModel.updateProviderStatus(
            Number(id),
            is_active
        );

        if (!provider) {
            return res.status(404).json({
                success: false,
                message: "Provider not found"
            });
        }

        res.status(200).json({
            success: true,
            message: `Provider account ${is_active ? "activated" : "deactivated"} successfully`,
            provider
        });
    } catch (error) {
        next(error);
    }
};

const getCategories = async (req, res, next) => {
    try {
        const categories = await adminModel.getCategories();

        res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            categories
        });
    } catch (error) {
        next(error);
    }
};

const createCategory = async (req, res, next) => {
    try {
        const { name, description } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const category = await adminModel.createCategory(
            name.trim(),
            description?.trim() || ""
        );

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            category
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const category = await adminModel.updateCategory(
            Number(id),
            name.trim(),
            description?.trim() || ""
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        const category = await adminModel.deleteCategory(Number(id));

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });
    } catch (error) {
        if (error.code === "23503") {
            return res.status(409).json({
                success: false,
                message: "This category is being used by providers or services and cannot be deleted"
            });
        }

        next(error);
    }
};

const getCustomers = async (req, res, next) => {
    try {
        const customers = await adminModel.getCustomers();

        res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            customers
        });
    } catch (error) {
        next(error);
    }
};

const updateCustomerStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { is_active } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        if (typeof is_active !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "is_active must be a boolean"
            });
        }

        const customer = await adminModel.updateCustomerStatus(
            Number(id),
            is_active
        );

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: `Customer account ${is_active ? "activated" : "deactivated"} successfully`,
            customer
        });
    } catch (error) {
        next(error);
    }
};

const getAppointments = async (req, res, next) => {
    try {
        const appointments = await adminModel.getAppointments();

        res.status(200).json({
            success: true,
            message: "Appointments fetched successfully",
            appointments
        });
    } catch (error) {
        next(error);
    }
};

const getSettings = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Settings page accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboard,
    getProviders,
    getProviderDetails,
    updateProviderApproval,
    updateProviderStatus,
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCustomers,
    updateCustomerStatus,
    getAppointments,
    getSettings
};
