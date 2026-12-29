
const express = require("express");
const router = express.Router();

const passport = require("../config/passport");
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

const validateCustomerRegistration = require("../validators/validateCustomerRegistration.js");
const validateProviderRegistration = require("../validators/validateProviderRegistration.js");

router.get(
    "/categories/active",
    authController.getActiveCategories
);

router.post(
    "/customer/register",
    validateCustomerRegistration,
    authController.registerCustomer
);

router.post(
    "/provider/register",
    validateProviderRegistration,
    authController.registerProvider
);

router.post(
    "/login",
    passport.authenticate("local"),
    authController.login
);

router.post(
    "/logout",
    authMiddleware,
    authController.logout
);

router.get(
    "/me",
    authMiddleware,
    authController.getMe
);

router.put(
    "/change-password",
    authMiddleware,
    authController.changePassword
);

module.exports = router;
