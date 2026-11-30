
import db from "../config/db.js";

const createReviewsTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS reviews (
            id INT AUTO_INCREMENT PRIMARY KEY,

            customer_id INT NOT NULL,
            product_id INT NOT NULL,

            rating INT NOT NULL,

            comment TEXT,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            UNIQUE (customer_id, product_id),

            FOREIGN KEY (customer_id)
            REFERENCES users(id),

            FOREIGN KEY (product_id)
            REFERENCES products(id),

            CHECK (rating BETWEEN 1 AND 5)
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Reviews table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Reviews table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createReviewsTable;
