const express = require("express");
const router = express.Router();

const passport = require("../config/passport");
const authController = require("../controllers/authController");
const authMiddleware =  require("../middlewares/authMiddleware");

router.post("/register", authController.register);

router.post("/login",passport.authenticate("local"),authController.login);

router.post("/logout",authMiddleware,authController.logout);

router.get("/me",authMiddleware,authController.getMe);

module.exports = router;