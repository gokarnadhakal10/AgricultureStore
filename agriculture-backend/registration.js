
import express from "express";
import bcrypt from "bcryptjs";
import db from "./config/db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            age,
            password,
            confirmPassword,
            gender,
            role,
            terms
        } = req.body;

        // 1. Check required fields
        if (
            !name || !email || !phone || !address ||
            !age || !password || !confirmPassword ||
            !gender || !role
        ) {
            return res.status(400).json({
                message: "Please fill all required fields."
            });
        }

        // 2. Check terms and conditions
        if (!terms) {
            return res.status(400).json({
                message: "Please accept the terms and conditions."
            });
        }

        // 3. Check password
        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match."
            });
        }

        // 4. Validate role
        if (!["FARMER", "CUSTOMER"].includes(role)) {
            return res.status(400).json({
                message: "Invalid user role."
            });
        }

        // 5. Prepare user information
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPhone = phone.trim();
        const cleanAddress = address.trim();

        if (
            !cleanName || !cleanEmail || !cleanPhone ||
            !cleanAddress || !Number.isInteger(Number(age)) ||
            Number(age) < 13 || Number(age) > 120
        ) {
            return res.status(400).json({
                message: "Please enter valid registration information."
            });
        }

        // 6. Check duplicate email
        const [existingUser] = await db.promise().execute(
            "SELECT id FROM users WHERE email = ?",
            [cleanEmail]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        // 7. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 8. Insert user into MySQL
        const [result] = await db.promise().execute(
            `INSERT INTO users
            (name, email, phone, address, age, password, gender, role)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                cleanName,
                cleanEmail,
                cleanPhone,
                cleanAddress,
                Number(age),
                hashedPassword,
                gender,
                role
            ]
        );

        // 9. Send success response
        return res.status(201).json({
            message: "Registration successful!",
            userId: result.insertId
        });

    } catch (error) {
        console.error("Registration error:", error.code, error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        return res.status(500).json({
            message: "Server error during registration."
        });
    }
});

export default router;
