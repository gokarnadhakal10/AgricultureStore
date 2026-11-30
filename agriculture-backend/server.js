
import express from "express";
import cors from "cors";
import "dotenv/config";

// Import database table functions
import createUsersTable from "./tables/userTable.js";
import createProductsTable from "./tables/products.js";
import createCartsTable from "./tables/carts.js";
import createCartItemsTable from "./tables/cartItems.js";
import createOrdersTable from "./tables/orders.js";
import createOrderItemsTable from "./tables/orderItems.js";
import createPaymentsTable from "./tables/payments.js";
import createReviewsTable from "./tables/reviews.js";
import createNotificationsTable from "./tables/notifications.js";
import createDeliveriesTable from "./tables/deliveries.js";

// Import routes
import registrationRoutes from "./registration.js";
import loginRoutes from "./login.js";
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to Online Agriculture Store Backend!");
});

// Registration route
app.use("/api", registrationRoutes);

// Create all database tables in correct order
const createTables = async () => {

    const tables = [
        createUsersTable,
        createProductsTable,
        createCartsTable,
        createCartItemsTable,
        createOrdersTable,
        createOrderItemsTable,
        createPaymentsTable,
        createReviewsTable,
        createNotificationsTable,
        createDeliveriesTable
    ];

    for (const createTable of tables) {

        await new Promise((resolve, reject) => {

            createTable((err) => {

                if (err) {
                    reject(err);
                } else {
                    resolve();
                }

            });

        });

    }

    console.log("All database tables created successfully!");
};

// Start server after creating tables
const startServer = async () => {

    try {

        await createTables();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (err) {

        console.error("Database table creation failed:", err);
        console.error("Server not started because table creation failed.");

    }

};

startServer();
