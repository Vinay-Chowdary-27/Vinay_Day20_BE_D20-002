require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

async function healthCheck() {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("Database Status: Healthy");
        console.log("Current Time:", result.rows[0].now);

        process.exit();
    } catch (error) {
        console.error("Database Status: Unhealthy");
        console.error(error.message);
    }
}

healthCheck();