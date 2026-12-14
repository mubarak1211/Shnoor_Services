const ROLES ={
    ADMIN: 1,
    PROVIDER: 2,
    CUSTOMER: 3
};

const authorizeRoles =(...allowedRoles)=>{
    return (req,res,next) => {
        if (!allowedRoles.includes(req.user.role_id)) {
            return res.status(403).json({
                success: false,
                message: "access Denied"
            });
        }
        next();
    };
};

module.exports = {
    authorizeRoles,
    ROLES
};