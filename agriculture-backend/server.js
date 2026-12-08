
import express from "express";
import cors from "cors";
import "dotenv/config";
import path from "path";

// Database tables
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

// Routes
import registrationRoutes from "./registration.js";
import loginRoutes from "./login.js";
import productRoutes from "./routes/product.js";
import customerRoutes from "./routes/customer.js";
import cartRoutes from "./routes/cart.js";

const app = express();

// --------------------------------
// MIDDLEWARE
// --------------------------------

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"))
);

// --------------------------------
// TEST ROUTE
// --------------------------------

app.get("/", (req, res) => {
    res.send("Welcome to Online Agriculture Store Backend!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is running"
    });
});

// --------------------------------
// API ROUTES
// --------------------------------

app.use("/api", registrationRoutes);
app.use("/api", loginRoutes);

app.use("/api/products", productRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/cart", cartRoutes);

// --------------------------------
// TABLE CREATION SUPPORT
// --------------------------------

const runTableCreation = (createTable) => {
    return new Promise((resolve, reject) => {
        let completed = false;

        const done = (err) => {
            if (completed) return;

            completed = true;

            if (err) {
                reject(err);
            } else {
                resolve();
            }
        };

        try {
            const result = createTable(done);

            if (result && typeof result.then === "function") {
                result.then(() => done()).catch(done);
            } else if (createTable.length === 0) {
                done();
            }

        } catch (error) {
            done(error);
        }
    });
};

// --------------------------------
// CREATE DATABASE TABLES
// --------------------------------

const createTables = async () => {

    const tables = [
        ["Users", createUsersTable],
        ["Products", createProductsTable],
        ["Carts", createCartsTable],
        ["Cart Items", createCartItemsTable],
        ["Orders", createOrdersTable],
        ["Order Items", createOrderItemsTable],
        ["Payments", createPaymentsTable],
        ["Reviews", createReviewsTable],
        ["Notifications", createNotificationsTable],
        ["Deliveries", createDeliveriesTable]
    ];

    for (const [name, createTable] of tables) {
        console.log(`Creating ${name} table...`);

        await runTableCreation(createTable);

        console.log(`${name} table ready!`);
    }

    console.log("All database tables initialized successfully!");
};

// --------------------------------
// ERROR HANDLER
// --------------------------------

app.use((err, req, res, next) => {
    console.error("Server Error:", err);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// --------------------------------
// START SERVER
// --------------------------------

const startServer = async () => {

    try {

        await createTables();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("Online Agriculture Store Backend");
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`Products: http://localhost:${PORT}/api/products`);
            console.log("--------------------------------");
        });

    } catch (error) {

        console.error("Database table creation failed:", error);
        console.error("Server was not started.");

        process.exit(1);
    }
};

startServer();
