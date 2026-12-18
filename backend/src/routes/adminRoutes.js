const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const adminController = require("../controllers/adminController");

router.use(authorizeRoles(ROLES.ADMIN));

router.get("/dashboard", adminController.getDashboard);
router.get("/providers", adminController.getProviders);
router.get("/customers", adminController.getCustomers);
router.get("/appointments", adminController.getAppointments);
router.get("/analytics", adminController.getAnalytics);
router.get("/commissions", adminController.getCommissions);
router.get("/settings", adminController.getSettings);

module.exports = router;
