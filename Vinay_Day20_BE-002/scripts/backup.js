require("dotenv").config();
const { exec } = require("child_process");
const fs = require("fs");

if (!fs.existsSync("backups")) {
    fs.mkdirSync("backups");
}

const backupFile = `backup_${Date.now()}.sql`;

const command =
`"C:\\Program Files\\PostgreSQL\\18\\bin\\pg_dump.exe" -U postgres -F p day20 -f "${backupFile}"`;
exec(command, (error) => {
    if (error) {
        console.error("Backup Error:", error.message);
        return;
    }

    console.log("Database Backup Successful");
    console.log("Backup File:", backupFile);
    console.log(process.env.PG_DUMP_PATH);
});