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

module.exports = {
    getDashboard
};