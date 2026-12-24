const deviceService = require("../services/device.service");

const getDevices = (req, res) => {
    res.json(deviceService.getDevices());
};

const addDevice = (req, res) => {
    try {
        const device = deviceService.addDevice(req.body);
        res.status(201).json(device);
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

module.exports = { getDevices, addDevice };
