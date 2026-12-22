const fs = require("fs");
const path = require("path");

const dataDirectory = path.join(__dirname, "..", "..", "data");
const devicesFile = path.join(dataDirectory, "devices.json");

if (!fs.existsSync(dataDirectory)) fs.mkdirSync(dataDirectory, { recursive: true });
if (!fs.existsSync(devicesFile)) {
    fs.writeFileSync(devicesFile, JSON.stringify([
        { name: "TV", id: "00:1B:44:11:3A:B7", type: "127.0.0.2", status: "2021-05-31", value: 50 },
        { name: "Washer", id: "00:1B:44:11:3A:B8", type: "127.0.0.3", status: "2021-05-31", value: 60 },
        { name: "Refrigerator", id: "00:1B:44:11:3A:B9", type: "127.0.0.4", status: "2021-05-31", value: 80 },
        { name: "Selling Fan", id: "00:1B:44:11:3A:C0", type: "127.0.0.5", status: "2021-05-31", value: 100 },
    ], null, 2));
}

const findAll = () => JSON.parse(fs.readFileSync(devicesFile, "utf8"));

const create = (device) => {
    const devices = findAll();
    devices.unshift(device);
    fs.writeFileSync(devicesFile, JSON.stringify(devices, null, 2));
    return device;
};

module.exports = { findAll, create };
