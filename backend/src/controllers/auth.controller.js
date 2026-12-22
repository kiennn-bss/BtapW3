const login = async (req, res) => {
    const { username, password } = req.body;

    if (username !== "john" || password !== "1234") {
        return res.status(401).json({
            status: "error",
            message: "Username hoặc password không chính xác",
        });
    }

    req.session.user = { username };
    res.status(200).json({
        status: "success",
        message: "Login successful!",
        data: { username },
    });
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.status(200).json({ status: "success" });
    });
};

module.exports = { login, logout };