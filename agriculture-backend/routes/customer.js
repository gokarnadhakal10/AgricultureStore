
import express from "express";
import jwt from "jsonwebtoken";
import { promiseDb } from "../config/db.js";

const router = express.Router();

// ----------------------------------
// VERIFY CUSTOMER TOKEN
// ----------------------------------
const verifyCustomer = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decoded.role !== "customer") {
            return res.status(403).json({
                success: false,
                message: "Only customers can access this feature."
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

// ----------------------------------
// GET ALL PRODUCTS + SEARCH
// GET /api/customer/products
// ----------------------------------
router.get("/products", async (req, res) => {
    try {
        const search = req.query.search || "";
        const searchValue = `%${search}%`;

        const sql = `
            SELECT
                p.*,
                u.name AS farmer_name
            FROM products p
            LEFT JOIN users u ON p.farmer_id = u.id
            WHERE
                p.name LIKE ?
                OR p.category LIKE ?
                OR u.name LIKE ?
            ORDER BY p.created_at DESC
        `;

        const [products] = await promiseDb.execute(sql, [
            searchValue,
            searchValue,
            searchValue
        ]);

        res.status(200).json({
            success: true,
            products
        });

    } catch (error) {
        console.error("Customer Products Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch products."
        });
    }
});

// ----------------------------------
// GET CUSTOMER CART
// GET /api/customer/cart
// ----------------------------------
router.get("/cart", verifyCustomer, async (req, res) => {
    try {
        const userId = req.user.id;

        const [carts] = await promiseDb.execute(
            "SELECT id FROM carts WHERE user_id = ? LIMIT 1",
            [userId]
        );

        if (carts.length === 0) {
            return res.status(200).json({
                success: true,
                cart: []
            });
        }

        const cartId = carts[0].id;

        const sql = `
            SELECT
                ci.id AS cart_item_id,
                ci.quantity AS cart_quantity,
                p.id AS product_id,
                p.name,
                p.price,
                p.unit,
                p.image,
                p.quantity AS available_quantity
            FROM cart_items ci
            JOIN products p ON ci.product_id = p.id
            WHERE ci.cart_id = ?
        `;

        const [cart] = await promiseDb.execute(sql, [cartId]);

        res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {
        console.error("Get Cart Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to load cart."
        });
    }
});

// ----------------------------------
// ADD PRODUCT TO CART
// POST /api/customer/cart
// ----------------------------------
router.post("/cart", verifyCustomer, async (req, res) => {
    try {
        const userId = req.user.id;
        const { product_id, quantity = 1 } = req.body;

        if (!product_id || !Number.isInteger(Number(quantity)) ||
            Number(quantity) < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid product and quantity are required."
            });
        }

        const [products] = await promiseDb.execute(
            "SELECT id, quantity, stockStatus FROM products WHERE id = ?",
            [product_id]
        );

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        const product = products[0];

        if (
            product.stockStatus === "Out of Stock" ||
            Number(product.quantity) < Number(quantity)
        ) {
            return res.status(400).json({
                success: false,
                message: "Not enough stock available."
            });
        }

        let [carts] = await promiseDb.execute(
            "SELECT id FROM carts WHERE user_id = ? LIMIT 1",
            [userId]
        );

        let cartId;

        if (carts.length === 0) {
            const [newCart] = await promiseDb.execute(
                "INSERT INTO carts (user_id) VALUES (?)",
                [userId]
            );

            cartId = newCart.insertId;
        } else {
            cartId = carts[0].id;
        }

        const [existingItems] = await promiseDb.execute(
            `SELECT id, quantity
             FROM cart_items
             WHERE cart_id = ? AND product_id = ?`,
            [cartId, product_id]
        );

        if (existingItems.length > 0) {
            const newQuantity =
                Number(existingItems[0].quantity) + Number(quantity);

            if (newQuantity > Number(product.quantity)) {
                return res.status(400).json({
                    success: false,
                    message: "Requested quantity exceeds available stock."
                });
            }

            await promiseDb.execute(
                "UPDATE cart_items SET quantity = ? WHERE id = ?",
                [newQuantity, existingItems[0].id]
            );

        } else {
            await promiseDb.execute(
                `INSERT INTO cart_items
                 (cart_id, product_id, quantity)
                 VALUES (?, ?, ?)`,
                [cartId, product_id, quantity]
            );
        }

        res.status(201).json({
            success: true,
            message: "Product added to cart."
        });

    } catch (error) {
        console.error("Add To Cart Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to add product to cart."
        });
    }
});

// ----------------------------------
// REMOVE ITEM FROM CART
// DELETE /api/customer/cart/:itemId
// ----------------------------------
router.delete(
    "/cart/:itemId",
    verifyCustomer,
    async (req, res) => {
        try {
            const userId = req.user.id;
            const itemId = req.params.itemId;

            const sql = `
                DELETE ci
                FROM cart_items ci
                JOIN carts c ON ci.cart_id = c.id
                WHERE ci.id = ? AND c.user_id = ?
            `;

            const [result] = await promiseDb.execute(sql, [
                itemId,
                userId
            ]);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Cart item not found."
                });
            }

            res.status(200).json({
                success: true,
                message: "Product removed from cart."
            });

        } catch (error) {
            console.error("Remove Cart Item Error:", error);

            res.status(500).json({
                success: false,
                message: "Unable to remove cart item."
            });
        }
    }
);

export default router;
