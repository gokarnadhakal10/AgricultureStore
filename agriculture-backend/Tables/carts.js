
// import db from "../config/db.js";

// const createCartsTable = () => {
//     return new Promise((resolve, reject) => {

//         const sql = `
//             CREATE TABLE IF NOT EXISTS carts (
//                 id INT AUTO_INCREMENT PRIMARY KEY,
//                 customer_id INT NOT NULL UNIQUE,
//                 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//                 FOREIGN KEY (customer_id)
//                 REFERENCES users(id)
//                 ON DELETE CASCADE
//             )
//         `;

//         db.query(sql, (err, result) => {
//             if (err) {
//                 console.error("Carts table error:", err);
//                 return reject(err);
//             }

//             console.log("Carts table created successfully!");
//             resolve(result);
//         });
//     });
// };

// export default createCartsTable;






import db from "../config/db.js";

const createCartsTable = () => {

    return new Promise((resolve, reject) => {

        const sql = `
            CREATE TABLE IF NOT EXISTS carts (
                id INT AUTO_INCREMENT PRIMARY KEY,
                customer_id INT NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT fk_cart_customer
                FOREIGN KEY (customer_id)
                REFERENCES users(id)
                ON DELETE CASCADE
            ) ENGINE=InnoDB
        `;

        db.query(sql, (err, result) => {

            if (err) {
                console.error("Carts Table Error:", err);
                return reject(err);
            }

            console.log("Carts table ready!");

            resolve(result);
        });

    });

};

export default createCartsTable;
