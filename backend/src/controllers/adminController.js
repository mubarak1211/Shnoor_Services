
const getDashboard = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin dashboard accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getProviders = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin providers accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getCustomers = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin customers accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getAppointments = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin appointments accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getAnalytics = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin analytics accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getCommissions = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin commissions accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getSettings = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Admin settings accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboard,
    getProviders,
    getCustomers,
    getAppointments,
    getAnalytics,
    getCommissions,
    getSettings
};
