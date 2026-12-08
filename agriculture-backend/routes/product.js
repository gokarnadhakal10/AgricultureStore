
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import jwt from "jsonwebtoken";
import { promiseDb } from "../config/db.js";
const router = express.Router();

// --------------------------------
// IMAGE UPLOAD CONFIGURATION
// --------------------------------

const uploadPath = "uploads/products";

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1e9) +
            path.extname(file.originalname);

        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,

    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images are allowed."));
        }
    },

    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// --------------------------------
// JWT AUTHENTICATION
// --------------------------------

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication token required."
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const sql = `
            SELECT
                p.*,
                u.name AS farmer_name
            FROM products p
            LEFT JOIN users u ON p.farmer_id = u.id
            ORDER BY p.created_at DESC
        `;

        const [products] = await promiseDb.execute(sql);

        res.status(200).json({
            success: true,
            products: products
        });

    } catch (error) {
        console.error("Fetch Products Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch products."
        });
    }
});

// --------------------------------
// ADD NEW PRODUCT
// --------------------------------

router.post(
    "/",
    verifyToken,
    upload.single("image"),
    async (req, res) => {

        try {

            const {
                name,
                category,
                price,
                quantity,
                unit,
                description,
                brand,
                stockStatus,
                location
            } = req.body;

            // Check user role
            const role = String(req.user.role).toLowerCase();

            if (!["admin", "farmer"].includes(role)) {
                return res.status(403).json({
                    success: false,
                    message: "Only admin and farmer can add products."
                });
            }

            // Validate required fields
            if (
                !name ||
                !category ||
                price === undefined ||
                quantity === undefined ||
                !unit ||
                !location
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide all required product details."
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Product image is required."
                });
            }

            if (
                !Number.isFinite(Number(price)) ||
                Number(price) <= 0 ||
                !Number.isFinite(Number(quantity)) ||
                Number(quantity) < 0
            ) {
                fs.unlinkSync(req.file.path);

                return res.status(400).json({
                    success: false,
                    message: "Invalid price or quantity."
                });
            }

            // Farmer gets their own ID.
            // Admin products have farmer_id = NULL.
            const farmer_id =
                role === "farmer" ? req.user.id : null;

            const image = req.file.filename;

            // Insert product into MySQL
            const sql = `
                INSERT INTO products
                (
                    farmer_id,
                    name,
                    category,
                    price,
                    quantity,
                    unit,
                    description,
                    brand,
                    stockStatus,
                    location,
                    image
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            const values = [
                farmer_id,
                name,
                category,
                Number(price),
                Number(quantity),
                unit,
                description || "",
                brand || "",
                stockStatus || "Available",
                location,
                image
            ];

            const [result] = await promiseDb.execute(sql, values);

            return res.status(201).json({
                success: true,
                message: "Product added successfully!",
                productId: result.insertId,
                image: image
            });

        } catch (error) {

            console.error("Add Product Error:", error);

            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }

            return res.status(500).json({
                success: false,
                message: "Failed to add product.",
                error: error.message
            });
        }
    }
);
// --------------------------------
// MULTER ERROR HANDLING
// --------------------------------

router.use((err, req, res, next) => {

    console.error("Product Upload Error:", err);

    return res.status(400).json({
        success: false,
        message: err.message || "Product upload failed."
    });

});

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const [products] = await promiseDb.query(
            `SELECT id, name, quantity, stockStatus FROM products`
        );

        res.status(200).json({
            success: true,
            products
        });

    } catch (error) {
        console.error("Fetch Products Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
});

export default router;
