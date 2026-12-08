
import db from "../config/db.js";

const createProductsTable = (callback) => {

    const sql = `
        CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,

            farmer_id INT  NULL,

            name VARCHAR(150) NOT NULL,

            category VARCHAR(100) NOT NULL,

            price DECIMAL(10,2) NOT NULL,

            quantity DECIMAL(10,2) NOT NULL,

            unit VARCHAR(30) DEFAULT 'Kg',

            description TEXT,

            brand VARCHAR(100),

            stockStatus VARCHAR(30) DEFAULT 'Available',

            location VARCHAR(200) NOT NULL,

            image VARCHAR(255),

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ON UPDATE CURRENT_TIMESTAMP,

            FOREIGN KEY (farmer_id)
            REFERENCES users(id)
            ON DELETE CASCADE
            
           
        )
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log("Products table creation failed:", err);
            if (callback) callback(err);
            return;
        }

        console.log("Products table created successfully!");

        if (callback) callback(null, result);
    });
};

export default createProductsTable;
