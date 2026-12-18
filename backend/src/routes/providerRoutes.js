const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const providerController = require("../controllers/providerController");

router.use(authorizeRoles(ROLES.PROVIDER));

router.get("/dashboard", providerController.getDashboard);
router.get("/schedule", providerController.getSchedule);
router.get("/appointments", providerController.getAppointments);
router.get("/availability", providerController.getAvailability);
router.get("/profile", providerController.getProfile);
router.get("/settings", providerController.getSettings);

module.exports = router;
