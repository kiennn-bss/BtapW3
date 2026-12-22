//check user login
const bcrypt = require("bcrypt");
const userModel = require("../models/user.model");

const login = async (username, password) => {
    const user = await userModel.findByUsername(username);

    if (!user) {
        throw new Error("Username hoặc password không chính xác");
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error("Username hoặc password không chính xác");
    }

    return {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        role: user.role
    };
};

module.exports = {
    login
};