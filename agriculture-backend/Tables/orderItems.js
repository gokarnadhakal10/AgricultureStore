
import db from "../config/db.js";

const createOrderItemsTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,

            order_id INT NOT NULL,
            product_id INT NOT NULL,
            farmer_id INT NOT NULL,

            quantity DECIMAL(10,2) NOT NULL,

            unit VARCHAR(30),

            price DECIMAL(10,2) NOT NULL,

            subtotal DECIMAL(12,2) NOT NULL,

            FOREIGN KEY (order_id)
            REFERENCES orders(id)
            ON DELETE CASCADE,

            FOREIGN KEY (product_id)
            REFERENCES products(id),

            FOREIGN KEY (farmer_id)
            REFERENCES users(id)
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Order items table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Order items table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createOrderItemsTable;
