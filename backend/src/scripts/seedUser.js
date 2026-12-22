const bcrypt = require("bcrypt");
const pool = require("../config/db");

async function createUser() {
    try {
        const username = "john";
        const password = "1234";

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO users (username, password, full_name, role)
             VALUES ($1, $2, $3, $4)
             ON CONFLICT (username) DO NOTHING`,
            [username, hashedPassword, "John", "admin"]
        );

        console.log("User john created successfully!");
    } catch (error) {
        console.error("Error creating user:", error.message);
    } finally {
        await pool.end();
    }
}

createUser();
