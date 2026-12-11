const bcrypt = require("bcrypt");
const userModel = require("../models/User");
const generateToken = require("../utils/generateToken");


const registerUser =async(userData)=>{
    console.log(userData);
    const {full_name,email,phone,password,role_id } = userData;

    const existingUser =await userModel.findUserByEmail(email);

    if(existingUser){
        throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user =await userModel.createUser(
        full_name,
        email,
        phone,
        hashedPassword,
        role_id
    );
    
    return user;
};
const loginUser =async(email, password) => {
    const user =await userModel.findUserByEmail(email);
    if (!user) {
        throw new Error("Invalid email or password ....Try again");
    }

    const isMatch =await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid password....Try again");
    }

    const token = generateToken(user);
    return {
        user:{
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role_id: user.role_id
        },
        token
    };
};

module.exports = {
    registerUser,
    loginUser
};
