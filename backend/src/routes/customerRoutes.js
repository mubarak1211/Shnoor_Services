const express = require("express");
const router = express.Router();

const { authorizeRoles, ROLES } = require("../middlewares/roleMiddleware");

router.use(authorizeRoles(ROLES.PROVIDER));

module.exports = router;