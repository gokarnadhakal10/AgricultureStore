
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import createUsersTable from "./tables/userTable.js";
import registrationRoutes from "./registration.js";

dotenv.config();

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

// Create table before starting server
const PORT = process.env.PORT || 5000;

createUsersTable((err) => {
    if (err) {
        console.error("Server not started because table creation failed.");
        return;
    }

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
