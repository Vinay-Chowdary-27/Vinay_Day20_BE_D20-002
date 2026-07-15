require("dotenv").config();
const { exec } = require("child_process");
const path = require("path");

const backupFile = "backup_1784115301106.sql";

const filePath = path.join(__dirname, "..", "backups", backupFile);

const command =
`"C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe" -U ${process.env.DB_USER} -d ${process.env.DB_NAME} -f "${filePath}"`;

exec(command, (error, stdout, stderr) => {
    if (error) {
        console.error("Restore Failed:", error.message);
        return;
    }

    console.log("Database Restored Successfully");
});