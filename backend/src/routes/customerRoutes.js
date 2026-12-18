const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const customerController = require("../controllers/customerController");

router.use(authorizeRoles(ROLES.CUSTOMER));

router.get("/dashboard", customerController.getDashboard);
router.get("/bookings", customerController.getBookings);
router.get("/services", customerController.getServices);
router.get("/book-appointment", customerController.bookAppointment);
router.get("/profile", customerController.getProfile);
router.get("/settings", customerController.getSettings);

module.exports = router;
