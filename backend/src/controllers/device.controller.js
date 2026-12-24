const deviceService = require("../services/device.service");

const getDevices = async (req, res) => {
    try {
        const devices = await deviceService.getDevices();
        res.json(devices);
    } catch (error) {
        console.error("Failed to get devices:", error);
        res.status(500).json({ message: "Failed to load devices" });
    }
};

const addDevice = async (req, res) => {
    try {
        const device = await deviceService.addDevice(req.body);
        res.status(201).json(device);
    } catch (error) {
        console.error("Failed to add device:", error);
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

module.exports = { getDevices, addDevice };
