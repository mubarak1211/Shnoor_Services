const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const userModel = require("../models/User");
passport.use(
    new LocalStrategy(
        { usernameField: "email", passwordField: "password" },
        async (email, password, done) => {
            try {
                console.log("Passport strategy started");
                console.log("Email received:", email);

                const user = await userModel.findUserByEmail(email);

                console.log("User found:", !!user);

                if (!user) {
                    return done(null, false, {
                        message: "Invalid email or password"
                    });
                }

                console.log("Password exists:", !!user.password);

                const isMatch = await bcrypt.compare(password, user.password);

                console.log("Password matched:", isMatch);

                if (!isMatch) {
                    return done(null, false, {
                        message: "Invalid email or password"
                    });
                }

                return done(null, user);

            } catch (error) {
                console.error("Passport error:", error);
                return done(error);
            }
        }
    )
);
passport.serializeUser((user, done)=>{
    done(null, user.id);
});

passport.deserializeUser(async(id,done)=>{
    try {
        const user = await userModel.findUserById(id);
        done(null, user);
    } catch (error) {
        done(error);
    }
});

module.exports = passport;
