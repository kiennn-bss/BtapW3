const deviceModel = require("../models/device.model");

const getDevices = async () => {
    return await deviceModel.findAll();
};

const generateMacAddress = () => {
    const segments = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 256)
            .toString(16)
            .padStart(2, "0")
            .toUpperCase()
    );

    return segments.join(":");
};

const addDevice = async ({ name, ip, type, power }) => {
    const normalizedName = name?.trim();
    const normalizedIp = ip?.trim();

    if (!normalizedName || !normalizedIp) {
        const error = new Error("Name and IP are required");
        error.statusCode = 400;
        throw error;
    }

    const duplicate = await deviceModel.findDuplicate(normalizedName, normalizedIp);
    if (duplicate) {
        const error = new Error(
            duplicate.name.toLowerCase() === normalizedName.toLowerCase()
                ? `Device name "${normalizedName}" already exists`
                : `IP address "${normalizedIp}" already exists`
        );
        error.statusCode = 409;
        throw error;
    }

    return await deviceModel.create({
        name: normalizedName,
        id: generateMacAddress(),
        type: type || "Sensor",
        status: "active",
        value: Math.max(0, Number(power) || 0),
        ip: normalizedIp
    });
};

module.exports = { getDevices, addDevice };
