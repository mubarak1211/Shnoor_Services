
const getDashboard = async (req, res, next) => {
    try {
        console.log("backend works")
        res.status(200).json({
            success: true,
            message: "Customer dashboard accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getBookings = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Customer bookings accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getServices = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Customer services accessed successfully"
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
        res.status(200).json({
            success: true,
            message: "Customer profile accessed successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getSettings = async (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Customer settings accessed successfully"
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
    getSettings
};
