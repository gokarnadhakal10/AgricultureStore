
import express from "express";
import jwt from "jsonwebtoken";
import { promiseDb } from "../config/db.js";

const router = express.Router();

// ========================================
// AUTHENTICATION MIDDLEWARE
// CUSTOMER AND FARMER CAN ACCESS CART
// ========================================

const verifyUser = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Please login first."
        });
    }

    try {
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const role = String(decoded.role).toUpperCase();

        if (!["CUSTOMER", "FARMER"].includes(role)) {
            return res.status(403).json({
                message: "Only customers and farmers can access the cart."
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};


// ========================================
// GET USER CART
// GET /api/cart
// ========================================

router.get("/", verifyUser, async (req, res) => {
    try {
        const userId = req.user.id;

        // Find user's cart
        const [carts] = await promiseDb.query(
            `SELECT id
             FROM carts
             WHERE customer_id = ?
             LIMIT 1`,
            [userId]
        );

        if (carts.length === 0) {
            return res.json({
                cart: []
            });
        }

        const cartId = carts[0].id;

        // Get all cart products
        const [items] = await promiseDb.query(
            `SELECT
                ci.id AS cart_item_id,
                ci.product_id,
                ci.quantity AS cart_quantity,
                p.name,
                p.price,
                p.unit,
                p.image,
                p.quantity AS available_quantity,
                p.farmer_id,
                p.category,
                p.brand,
                p.location
             FROM cart_items ci
             JOIN products p ON ci.product_id = p.id
             WHERE ci.cart_id = ?
             ORDER BY ci.id DESC`,
            [cartId]
        );

        return res.json({
            cart: items
        });

    } catch (error) {
        console.error("Get Cart Error:", error);

        return res.status(500).json({
            message: "Unable to fetch cart."
        });
    }
});


// ========================================
// ADD PRODUCT TO CART
// POST /api/cart
// ========================================

router.post("/", verifyUser, async (req, res) => {
    try {
        const userId = req.user.id;

        const { product_id, quantity = 1 } = req.body;

        const productId = Number(product_id);
        const qty = Number(quantity);

        // Validate input
        if (
            !Number.isInteger(productId) ||
            productId <= 0 ||
            !Number.isInteger(qty) ||
            qty <= 0
        ) {
            return res.status(400).json({
                message: "Invalid product or quantity."
            });
        }

        // Find product
        const [products] = await promiseDb.query(
            `SELECT
                id,
                name,
                quantity,
                stockStatus,
                farmer_id
             FROM products
             WHERE id = ?`,
            [productId]
        );

        if (products.length === 0) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        const product = products[0];

        // Prevent farmers from buying their own products
        if (Number(product.farmer_id) === Number(userId)) {
            return res.status(400).json({
                message: "You cannot add your own product to your cart."
            });
        }

        // Check product availability
        if (
            String(product.stockStatus).toLowerCase() !== "available" ||
            Number(product.quantity) <= 0
        ) {
            return res.status(400).json({
                message: "This product is currently unavailable."
            });
        }

        // Find existing cart
        const [carts] = await promiseDb.query(
            `SELECT id
             FROM carts
             WHERE customer_id = ?
             LIMIT 1`,
            [userId]
        );

        let cartId;

        // Create cart if it does not exist
        if (carts.length === 0) {
            const [result] = await promiseDb.query(
                `INSERT INTO carts (customer_id)
                 VALUES (?)`,
                [userId]
            );

            cartId = result.insertId;

        } else {
            cartId = carts[0].id;
        }

        // Check whether product already exists in cart
        const [existing] = await promiseDb.query(
            `SELECT id, quantity
             FROM cart_items
             WHERE cart_id = ?
             AND product_id = ?
             LIMIT 1`,
            [cartId, productId]
        );

        if (existing.length > 0) {

            // Increase existing quantity
            const newQuantity =
                Number(existing[0].quantity) + qty;

            if (newQuantity > Number(product.quantity)) {
                return res.status(400).json({
                    message: "Requested quantity exceeds available stock."
                });
            }

            await promiseDb.query(
                `UPDATE cart_items
                 SET quantity = ?
                 WHERE id = ?`,
                [newQuantity, existing[0].id]
            );

        } else {

            // Add new product
            if (qty > Number(product.quantity)) {
                return res.status(400).json({
                    message: "Not enough stock available."
                });
            }

            await promiseDb.query(
                `INSERT INTO cart_items
                 (cart_id, product_id, quantity)
                 VALUES (?, ?, ?)`,
                [cartId, productId, qty]
            );
        }

        return res.status(201).json({
            message: "Product added to cart successfully."
        });

    } catch (error) {
        console.error("Add Cart Error:", error);

        return res.status(500).json({
            message: "Failed to add product to cart."
        });
    }
});


// ========================================
// UPDATE CART PRODUCT QUANTITY
// PUT /api/cart/:id
// ========================================

router.put("/:id", verifyUser, async (req, res) => {
    try {
        const userId = req.user.id;

        const itemId = Number(req.params.id);
        const quantity = Number(req.body.quantity);

        // Validate input
        if (
            !Number.isInteger(itemId) ||
            itemId <= 0 ||
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            return res.status(400).json({
                message: "Invalid item or quantity."
            });
        }

        // Check cart item ownership and stock
        const [items] = await promiseDb.query(
            `SELECT
                ci.id,
                p.quantity AS available_quantity,
                p.stockStatus
             FROM cart_items ci
             JOIN carts c ON ci.cart_id = c.id
             JOIN products p ON ci.product_id = p.id
             WHERE ci.id = ?
             AND c.customer_id = ?`,
            [itemId, userId]
        );

        if (items.length === 0) {
            return res.status(404).json({
                message: "Cart item not found."
            });
        }

        const item = items[0];

        if (
            String(item.stockStatus).toLowerCase() !== "available" ||
            Number(item.available_quantity) <= 0
        ) {
            return res.status(400).json({
                message: "This product is currently unavailable."
            });
        }

        if (quantity > Number(item.available_quantity)) {
            return res.status(400).json({
                message: "Requested quantity exceeds available stock."
            });
        }

        // Update quantity
        await promiseDb.query(
            `UPDATE cart_items
             SET quantity = ?
             WHERE id = ?`,
            [quantity, itemId]
        );

        return res.json({
            message: "Cart quantity updated successfully."
        });

    } catch (error) {
        console.error("Update Cart Error:", error);

        return res.status(500).json({
            message: "Unable to update cart."
        });
    }
});


// ========================================
// REMOVE PRODUCT FROM CART
// DELETE /api/cart/:id
// ========================================

router.delete("/:id", verifyUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const itemId = Number(req.params.id);

        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({
                message: "Invalid cart item ID."
            });
        }

        // Delete only if this cart belongs to the logged-in user
        const [result] = await promiseDb.query(
            `DELETE ci
             FROM cart_items ci
             JOIN carts c ON ci.cart_id = c.id
             WHERE ci.id = ?
             AND c.customer_id = ?`,
            [itemId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Cart item not found."
            });
        }

        return res.json({
            message: "Product removed successfully."
        });

    } catch (error) {
        console.error("Remove Cart Error:", error);

        return res.status(500).json({
            message: "Unable to remove product."
        });
    }
});

export default router;
