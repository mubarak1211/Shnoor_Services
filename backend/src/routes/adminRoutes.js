const express = require("express");
const router = express.Router();
const {authorizeRoles,ROLES} = require("../middlewares/roleMiddleware");
const adminController = require("../controllers/adminController");

router.use(authorizeRoles(ROLES.ADMIN));

router.get("/dashboard", adminController.getDashboard);

module.exports = router;
