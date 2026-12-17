const authService = require("../services/authService");

const register = async(req,res)=>{
    try {
        const user = await authService.registerUser(req.body);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const login = (req,res)=>{
    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: req.user.id,
            full_name: req.user.full_name,
            email: req.user.email,
            role_id: req.user.role_id
        }
    });
};

const getMe = (req,res)=>{
    res.status(200).json({
        success: true,
        user: {
            id: req.user.id,
            full_name: req.user.full_name,
            email: req.user.email,
            role_id: req.user.role_id
        }
    });
};


const logout = (req,res,next)=>{
    req.logout((error)=>{
        if (error) {
            return next(error);
        }
        req.session.destroy((error) => {
            if (error) {
                return next(error);
            }
            res.clearCookie(
                "connect.sid",
                {
                    path: "/",
                    httpOnly: true,
                    secure: process.env.COOKIE_SECURE === "true",
                    sameSite: process.env.COOKIE_SAME_SITE || "lax"
                }
            );

            return res.status(200).json({
                success: true,
                message: "Logged out successfully"
            });
        });
    });
};


module.exports = {
    register,
    login,
    getMe,
    logout
};