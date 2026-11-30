

import db from "../config/db.js";

const createCartsTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS carts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_id INT NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (customer_id)
            REFERENCES users(id)
            ON DELETE CASCADE
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Carts table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Carts table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createCartsTable;
