const jwt =require("jsonwebtoken");
const generateToken =(user)=> {
    return jwt.sign(
        {
            id: user.id,
            role_id: user.role_id
        },
        "shnoorServices_key",
        {
            expiresIn: "1d"
        }
    );
};
module.exports = generateToken;
