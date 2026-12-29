
const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const appointmentController = require("../controllers/appointmentController");

router.use(authorizeRoles(ROLES.CUSTOMER));

router.get(
    "/providers/:providerId/services",
    appointmentController.getProviderServices
);

router.get(
    "/availability",
    appointmentController.getAvailableSlots
);

router.post(
    "/",
    appointmentController.createAppointment
);

module.exports = router;
