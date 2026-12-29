const express = require("express");
const app = express();
const cors = require("cors");

const session = require("express-session");
const PgSession = require("connect-pg-simple")(session);

const pool = require("./config/db");
const passport = require("./config/passport");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const providerRoutes = require("./routes/providerRoutes");
const customerRoutes = require("./routes/customerRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");


const errorMiddleware = require("./middlewares/errorMiddleware");


app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});


const sessionStore = new PgSession({
    pool: pool,
    createTableIfMissing: true,
    tableName: "user_sessions"
});

app.use(
    session({
        store: sessionStore,
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: process.env.COOKIE_SECURE === "true",
            sameSite: process.env.COOKIE_SAME_SITE || "lax",
            maxAge: 24 * 60 * 60 * 1000
        }
    })
);

app.use(passport.initialize());
app.use(passport.session());



app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/provider", providerRoutes);
app.use("/customer", customerRoutes);

app.use("/appointments", appointmentRoutes);


app.use(errorMiddleware);

module.exports = app;
