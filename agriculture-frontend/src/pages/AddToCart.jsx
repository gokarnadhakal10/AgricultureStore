
import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router";

const API_URL = "http://localhost:5000";

function AddToCart() {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    // --------------------------------
    // FETCH CART
    // --------------------------------

    const fetchCart = useCallback(async () => {
        if (!token) {
            setError("Please login to view your cart.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch(`${API_URL}/api/cart`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load cart.");
            }

            setCart(data.cart || []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    // --------------------------------
    // ADD PRODUCT TO CART
    // --------------------------------

    const addToCart = async (productId) => {
        try {
            if (!token) {
                alert("Please login first.");
                return;
            }

            const response = await fetch(`${API_URL}/api/cart`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    product_id: productId,
                    quantity: 1
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add product.");
            }

            setMessage("Product added successfully!");
            setError("");

            await fetchCart();

        } catch (err) {
            setError(err.message);
        }
    };

    // --------------------------------
    // UPDATE QUANTITY
    // --------------------------------

    const updateQuantity = async (item, quantity) => {
        if (quantity < 1) return;

        if (quantity > Number(item.available_quantity)) {
            setError("Not enough stock available.");
            return;
        }

        try {
            setUpdating(true);
            setMessage("");
            setError("");

            const response = await fetch(
                `${API_URL}/api/cart/${item.cart_item_id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ quantity })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update quantity.");
            }

            setMessage(data.message || "Cart updated.");
            await fetchCart();

        } catch (err) {
            setError(err.message);
        } finally {
            setUpdating(false);
        }
    };

    // --------------------------------
    // REMOVE PRODUCT
    // --------------------------------

    const removeProduct = async (itemId) => {
        if (!window.confirm("Are you sure you want to remove this product?")) {
            return;
        }

        try {
            setMessage("");
            setError("");

            const response = await fetch(
                `${API_URL}/api/cart/${itemId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to remove product.");
            }

            setMessage("Product removed successfully.");
            await fetchCart();

        } catch (err) {
            setError(err.message);
        }
    };

    // --------------------------------
    // IMAGE URL
    // --------------------------------

    const getImageUrl = (image) => {
        if (!image) return null;

        if (image.startsWith("http")) {
            return image;
        }

        return `${API_URL}/uploads/products/${image}`;
    };

    // --------------------------------
    // TOTAL CALCULATIONS
    // --------------------------------

    const totalPrice = cart.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.cart_quantity),
        0
    );

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.cart_quantity),
        0
    );

    // --------------------------------
    // LOADING
    // --------------------------------

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg font-semibold text-green-700">
                    Loading your cart...
                </p>
            </div>
        );
    }

    // --------------------------------
    // MAIN UI
    // --------------------------------

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">

            <div className="mx-auto max-w-7xl">

                {/* HEADER */}

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        My Shopping Cart 🛒
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Review your agricultural products before checkout.
                    </p>
                </div>

                {/* MESSAGES */}

                {message && (
                    <div className="mb-5 rounded-lg bg-green-100 p-4 text-green-800">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {/* EMPTY CART */}

                {cart.length === 0 ? (

                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

                        <div className="mb-5 text-7xl">🛒</div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            Your cart is empty
                        </h2>

                        <p className="mt-3 text-gray-500">
                            You haven't added any products yet.
                        </p>

                        <Link
                            to="/customer"
                            className="mt-7 inline-block rounded-lg bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                        {/* PRODUCTS */}

                        <div className="space-y-5 lg:col-span-2">

                            {cart.map((item) => (

                                <div
                                    key={item.cart_item_id}
                                    className="flex flex-col gap-5 rounded-xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                                >

                                    {/* IMAGE */}

                                    {item.image ? (

                                        <img
                                            src={getImageUrl(item.image)}
                                            alt={item.name}
                                            className="h-32 w-full rounded-lg object-cover sm:w-36"
                                        />

                                    ) : (

                                        <div className="flex h-32 w-full items-center justify-center rounded-lg bg-gray-100 text-gray-400 sm:w-36">
                                            No Image
                                        </div>

                                    )}

                                    {/* DETAILS */}

                                    <div className="flex-1">

                                        <h3 className="text-lg font-bold text-gray-800">
                                            {item.name}
                                        </h3>

                                        <p className="mt-1 font-semibold text-green-700">
                                            Rs. {Number(item.price).toFixed(2)} / {item.unit}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Available stock: {item.available_quantity}
                                        </p>

                                        <p className="mt-3 font-semibold text-gray-800">
                                            Subtotal: Rs. {
                                                (
                                                    Number(item.price) *
                                                    Number(item.cart_quantity)
                                                ).toFixed(2)
                                            }
                                        </p>

                                    </div>

                                    {/* QUANTITY */}

                                    <div className="flex items-center gap-3">

                                        <button
                                            disabled={
                                                updating ||
                                                Number(item.cart_quantity) <= 1
                                            }
                                            onClick={() =>
                                                updateQuantity(
                                                    item,
                                                    Number(item.cart_quantity) - 1
                                                )
                                            }
                                            className="h-9 w-9 rounded-lg bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-40"
                                        >
                                            -
                                        </button>

                                        <span className="min-w-6 text-center font-bold">
                                            {item.cart_quantity}
                                        </span>

                                        <button
                                            disabled={
                                                updating ||
                                                Number(item.cart_quantity) >=
                                                Number(item.available_quantity)
                                            }
                                            onClick={() =>
                                                updateQuantity(
                                                    item,
                                                    Number(item.cart_quantity) + 1
                                                )
                                            }
                                            className="h-9 w-9 rounded-lg bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-40"
                                        >
                                            +
                                        </button>

                                    </div>

                                    {/* REMOVE */}

                                    <button
                                        onClick={() =>
                                            removeProduct(item.cart_item_id)
                                        }
                                        className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                                    >
                                        Remove
                                    </button>

                                </div>

                            ))}

                        </div>

                        {/* ORDER SUMMARY */}

                        <div className="h-fit rounded-xl border bg-white p-6 shadow-sm">

                            <h2 className="mb-6 text-xl font-bold text-gray-800">
                                Order Summary
                            </h2>

                            <div className="flex justify-between border-b pb-4 text-gray-600">
                                <span>Total Products</span>
                                <span>{cart.length}</span>
                            </div>

                            <div className="mt-4 flex justify-between border-b pb-4 text-gray-600">
                                <span>Total Quantity</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="mt-4 flex justify-between border-b pb-4 text-gray-600">
                                <span>Subtotal</span>
                                <span>Rs. {totalPrice.toFixed(2)}</span>
                            </div>

                            <div className="mt-4 flex justify-between text-gray-600">
                                <span>Delivery</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <div className="mt-6 flex justify-between text-xl font-bold text-green-800">
                                <span>Total</span>
                                <span>Rs. {totalPrice.toFixed(2)}</span>
                            </div>

                            <button
                                onClick={() => alert("Checkout will be connected next.")}
                                className="mt-7 w-full rounded-lg bg-green-700 py-3 font-bold text-white hover:bg-green-800"
                            >
                                Proceed to Checkout
                            </button>

                            <Link
                                to="/customer"
                                className="mt-5 block text-center text-sm font-semibold text-green-700 hover:underline"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default AddToCart;
