
import db from "../config/db.js";

const createCartItemsTable = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            CREATE TABLE IF NOT EXISTS cart_items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                cart_id INT NOT NULL,
                product_id INT NOT NULL,
                quantity DECIMAL(10,2) NOT NULL DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                UNIQUE KEY unique_cart_product (cart_id, product_id),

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
                console.error("Cart items table error:", err);
                return reject(err);
            }

            console.log("Cart items table created successfully!");
            resolve(result);
        });
    });
};

export default createCartItemsTable;
