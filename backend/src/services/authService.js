const bcrypt = require("bcrypt");
const userModel = require("../models/User");

const registerUser = async (userData)=>{
    const { full_name, email, phone, password, role_id } = userData;
    const existingUser = await userModel.findUserByEmail(email);

    if(existingUser){
        throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.createUser(
        full_name,
        email,
        phone,
        hashedPassword,
        role_id
    );

    return user;
};

module.exports = {
    registerUser
};
