const express = require("express");
const logController = require("../controllers/log.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);
router.get("/", logController.getLogs);

module.exports = router;
