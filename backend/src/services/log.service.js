const logModel = require("../models/log.model");

const getLogs = ({ search } = {}) => {
    const logs = logModel.findAll();
    if (!search?.trim()) return logs;
    const keyword = search.trim().toLowerCase();
    return logs.filter((log) => log.device.toLowerCase().includes(keyword));
};

module.exports = { getLogs };
