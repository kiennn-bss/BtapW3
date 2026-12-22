const express = require("express");
const deviceController = require("../controllers/device.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);
router.get("/", deviceController.getDevices);
router.post("/", deviceController.addDevice);

module.exports = router;
