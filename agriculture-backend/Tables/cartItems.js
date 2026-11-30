
import db from "../config/db.js";

const createCartItemsTable = (callback) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS cart_items (
            id INT AUTO_INCREMENT PRIMARY KEY,

            cart_id INT NOT NULL,
            product_id INT NOT NULL,

            quantity DECIMAL(10,2) NOT NULL,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            UNIQUE (cart_id, product_id),

            FOREIGN KEY (cart_id)
            REFERENCES carts(id)
            ON DELETE CASCADE,

            FOREIGN KEY (product_id)
            REFERENCES products(id)
            ON DELETE CASCADE
        )
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Cart items table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Cart items table created successfully!");
        if (callback) callback(null, result);
    });
};

export default createCartItemsTable;
