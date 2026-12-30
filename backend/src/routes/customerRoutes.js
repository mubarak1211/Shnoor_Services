const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const customerController = require("../controllers/customerController");

router.use(authorizeRoles(ROLES.CUSTOMER));

router.get("/dashboard", customerController.getDashboard);

router.get("/bookings", customerController.getBookings);
router.put("/bookings/:id/cancel", customerController.cancelBooking);
router.post("/bookings/:id/review", customerController.createBookingReview);

router.get("/services", customerController.getServices);

router.get("/profile", customerController.getProfile);
router.put("/profile", customerController.updateProfile);

router.get("/settings", customerController.getSettings);
router.put("/password", customerController.changePassword);

module.exports = router;
