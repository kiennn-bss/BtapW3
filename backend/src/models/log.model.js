const logs = Array.from({ length: 30 }, (_, index) => {
    const devices = ["Temperature Sensor", "Motion Sensor", "Gateway 01", "Smart Controller", "Humidity Sensor"];
    const actions = ["Data report", "Device connected", "Firmware update", "Status check", "Alarm triggered"];
    const statuses = ["Success", "Success", "Success", "Warning", "Error"];
    return {
        id: index + 1,
        device: devices[index % devices.length],
        action: actions[index % actions.length],
        status: statuses[index % statuses.length],
        timestamp: `2026-12-${String(20 - (index % 20)).padStart(2, "0")} ${String(8 + (index % 12)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}:00`,
    };
});

const findAll = () => logs;

module.exports = { findAll };
