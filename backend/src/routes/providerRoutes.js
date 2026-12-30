
const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const providerController = require("../controllers/providerController");

router.use(authorizeRoles(ROLES.PROVIDER));

router.get("/dashboard", providerController.getDashboard);

router.get("/schedule", providerController.getSchedule);

router.get("/appointments", providerController.getAppointments);

router.put(
    "/appointments/:id/confirm",
    providerController.confirmAppointment
);

router.put(
    "/appointments/:id/reject",
    providerController.rejectAppointment
);

router.put(
    "/appointments/:id/complete",
    providerController.completeAppointment
);

router.put(
    "/appointments/:id/cancel",
    providerController.cancelAppointment
);

router.get("/availability", providerController.getAvailability);
router.put("/availability", providerController.updateAvailability);

router.post("/unavailability", providerController.addUnavailableDate);

router.delete(
    "/unavailability/:id",
    providerController.deleteUnavailableDate
);

router.get("/profile", providerController.getProfile);
router.put("/profile", providerController.updateProfile);

router.get("/settings", providerController.getSettings);
router.get("/reviews", providerController.getReviews);

module.exports = router;
