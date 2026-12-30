
const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");
const adminController = require("../controllers/adminController");

router.use(authorizeRoles(ROLES.ADMIN));

router.get("/dashboard", adminController.getDashboard);

router.get("/providers", adminController.getProviders);
router.get("/providers/:id", adminController.getProviderDetails);
router.patch("/providers/:id/approval", adminController.updateProviderApproval);
router.patch("/providers/:id/status", adminController.updateProviderStatus);

router.get("/categories", adminController.getCategories);
router.post("/categories", adminController.createCategory);
router.put("/categories/:id", adminController.updateCategory);
router.delete("/categories/:id", adminController.deleteCategory);

router.get("/customers", adminController.getCustomers);
router.patch("/customers/:id/status", adminController.updateCustomerStatus);

router.get("/appointments", adminController.getAppointments);


router.get("/settings", adminController.getSettings);

module.exports = router;
