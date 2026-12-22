const deviceModel = require("../models/device.model");

const getDevices = () => deviceModel.findAll();

const generateMacAddress = () => {
    const segments = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 256).toString(16).padStart(2, "0").toUpperCase()
    );
    return segments.join(":");
};

const addDevice = ({ name, ip, type, power }) => {
    if (!name?.trim() || !ip?.trim()) {
        const error = new Error("Name and IP are required");
        error.statusCode = 400;
        throw error;
    }
    return deviceModel.create({
        name: name.trim(),
        id: generateMacAddress(),
        type: ip.trim(),
        status: "2021-05-31",
        value: Math.max(0, Number(power) || 0),
    });
};

module.exports = { getDevices, addDevice };
