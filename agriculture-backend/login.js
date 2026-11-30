
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "./config/db.js";

const router = express.Router();

// POST: http://localhost:5000/api/login
router.post("/login", (req, res) => {
    const { email, password, role } = req.body;

    // Check required fields
    if (!email || !password || !role) {
        return res.status(400).json({
            success: false,
            message: "Please provide email, password and role"
        });
    }

    // Find user by email
    const sql = `
        SELECT id, name, email, password, role
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email.trim()], (err, results) => {
        if (err) {
            console.error("Login database error:", err);

            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }

        // Check user exists
        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = results[0];

        // Compare password with hashed password
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Password verification failed"
                });
            }

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            // Verify selected role against database role
            if (user.role.toUpperCase() !== role.toUpperCase()) {
                return res.status(403).json({
                    success: false,
                    message: "You selected the wrong login role"
                });
            }

            // Create JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            return res.status(200).json({
                success: true,
                message: "Login successful",
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        });
    });
});

export default router;
