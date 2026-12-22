const logService = require("../services/log.service");

const getLogs = (req, res) => {
    res.json(logService.getLogs({ search: req.query.search }));
};

module.exports = { getLogs };
