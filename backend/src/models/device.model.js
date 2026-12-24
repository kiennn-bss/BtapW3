const pool = require("../config/db");

const findAll = async () => {
    const result = await pool.query(
        "SELECT * FROM devices ORDER BY created_at DESC"
    );

    return result.rows;
};

const create = async (device) => {
    const { name, id, type, status, value, ip } = device;

    const result = await pool.query(
        `INSERT INTO devices (id, name, type, status, value, ip)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [id, name, type, status, value, ip]
    );

    return result.rows[0];
};

module.exports = { findAll, create };
