const ROLES = {
    ADMIN: 1,
    PROVIDER: 2,
    CUSTOMER: 3
};

const authorizeRoles = (...allowedRoles) => {
    return (req,res,next)=>{
        if (!req.isAuthenticated()) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        if (!allowedRoles.includes(Number(req.user.role_id))) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }
        next();
    };
};

module.exports = {
    authorizeRoles,
    ROLES
};