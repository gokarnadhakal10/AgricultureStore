
import db from "../config/db.js";

const createNotificationsTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS notifications (
            id INT AUTO_INCREMENT PRIMARY KEY,

            user_id INT NOT NULL,

            message TEXT NOT NULL,

            is_read BOOLEAN DEFAULT FALSE,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (user_id)
            REFERENCES users(id)
            ON DELETE CASCADE
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Notifications table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Notifications table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createNotificationsTable;