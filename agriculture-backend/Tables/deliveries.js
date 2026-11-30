
import db from "../config/db.js";

const createDeliveriesTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS deliveries (
            id INT AUTO_INCREMENT PRIMARY KEY,

            order_id INT NOT NULL UNIQUE,

            tracking_number VARCHAR(100),

            delivery_status ENUM(
                'Pending',
                'Assigned',
                'Picked Up',
                'In Transit',
                'Delivered',
                'Failed'
            ) DEFAULT 'Pending',

            delivery_address TEXT NOT NULL,

            delivery_date DATETIME,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (order_id)
            REFERENCES orders(id)
            ON DELETE CASCADE
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Deliveries table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Deliveries table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createDeliveriesTable;