
import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../farmer/SideBar";

const API_URL = "http://localhost:5000";

function Customer() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [cartLoading, setCartLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    // --------------------------------
    // FETCH ALL PRODUCTS
    // --------------------------------

const fetchProducts = async () => {
    try {
        setLoading(true);
        setError("");

        const response = await fetch(
            `${API_URL}/api/products`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load products."
            );
        }

        setProducts(data.products || []);

    } catch (error) {
        console.error("Products Error:", error);
        setError(error.message);

    } finally {
        setLoading(false);
    }
};

    // --------------------------------
    // FETCH CUSTOMER CART
    // --------------------------------
    const fetchCart = async () => {
        if (!token) return;

        try {
            setCartLoading(true);

            const response = await fetch(
                `${API_URL}/api/customer/cart`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load cart.");
            }

            setCart(data.cart || []);

        } catch (error) {
            console.error("Cart Error:", error);

        } finally {
            setCartLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCart();
    }, []);

    // --------------------------------
    // SEARCH PRODUCTS
    // --------------------------------
    const filteredProducts = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        if (!searchText) return products;

        return products.filter((product) => {
            return (
                product.name?.toLowerCase().includes(searchText) ||
                product.farmer_name?.toLowerCase().includes(searchText) ||
                product.category?.toLowerCase().includes(searchText)
            );
        });
    }, [products, search]);

    // --------------------------------
    // ADD PRODUCT TO CART
    // --------------------------------
 
// const addToCart = async (product) => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//         alert("Please login first.");
//         return;
//     }

//     try {
//         const response = await fetch(
//             "http://localhost:5000/api/cart/add",
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     Authorization: `Bearer ${token}`
//                 },
//                 body: JSON.stringify({
//                     product_id: product.id,
//                     quantity: 1
//                 })
//             }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//             throw new Error(data.message || "Unable to add product.");
//         }

//         alert(data.message);

//     } catch (error) {
//         console.error("Add to Cart Error:", error);
//         alert(error.message);
//     }
// };




const addToCart = async (product) => {

    if (!token) {
        alert("Please login first.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/api/cart`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    product_id: product.id,
                    quantity: 1
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to add product."
            );
        }

        alert(data.message || "Product added successfully!");

        await fetchCart();

    } catch (error) {
        console.error("Add to Cart Error:", error);
        alert(error.message);
    }
};

    // --------------------------------
    // REMOVE PRODUCT FROM CART
    // --------------------------------
    const removeFromCart = async (cartItemId) => {
        try {
            const response = await fetch(
                `${API_URL}/api/customer/cart/${cartItemId}`,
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

            setMessage(data.message);
            await fetchCart();

        } catch (error) {
            setMessage(error.message);
        }
    };

    // --------------------------------
    // PRODUCT IMAGE URL
    // --------------------------------
    const getImageUrl = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) {
            return image;
        }

        return `${API_URL}/uploads/products/${image}`;
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* HEADER */}
            <header className="flex flex-wrap items-center justify-between gap-4  px-6 py-5 text-white shadow">
               

                <div className="flex items-center gap-2">
                    <a
                        href="#products"
                        className="rounded-lg px-4 py-2 text-black hover:bg-green-700"
                    >
                        Products
                    </a>
<a href="/add-to-cart">
    🛒 My Cart
</a>
                </div>
            </header>

            {/* WELCOME SECTION */}
            <section className="bg-green-100 px-6 py-12 text-center">
                <h2 className="text-3xl font-bold text-green-900 md:text-4xl">
                    Welcome to Our Agriculture Store
                </h2>

                <p className="mx-auto mt-3 max-w-2xl text-gray-700">
                    Discover fresh agricultural products and buy directly
                    from farmers at reasonable prices.
                </p>
            </section>

            <main className="mx-auto max-w-7xl px-5 py-10">

                {/* MESSAGE */}
                {message && (
                    <div className="mb-5 rounded-lg bg-green-100 p-3 text-green-800">
                        {message}
                    </div>
                )}

                {/* PRODUCTS SECTION */}
                <section id="products">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">
                                Available Products
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                {filteredProducts.length} products found
                            </p>
                        </div>

                        <input
                            type="text"
                            placeholder="Search product, farmer or category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 sm:w-96"
                        />
                    </div>

                    {/* LOADING */}
                    {loading && (
                        <p className="py-12 text-center text-gray-500">
                            Loading products...
                        </p>
                    )}

                    {/* ERROR */}
                    {!loading && error && (
                        <div className="rounded-lg bg-red-100 p-4 text-center text-red-700">
                            {error}

                            <button
                                onClick={fetchProducts}
                                className="ml-3 font-semibold underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* PRODUCT GRID */}
                    {!loading && !error && filteredProducts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    {/* IMAGE */}
                                    {product.image ? (
                                        <img
                                            src={getImageUrl(product.image)}
                                            alt={product.name}
                                            className="h-48 w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-48 items-center justify-center bg-gray-100 text-gray-400">
                                            No Image Available
                                        </div>
                                    )}

                                    {/* DETAILS */}
                                    <div className="p-4">

                                        <div className="mb-2 flex items-start justify-between gap-2">
                                            <h3 className="text-lg font-bold text-gray-800">
                                                {product.name}
                                            </h3>

                                            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
                                                {product.category}
                                            </span>
                                        </div>

                                        <p className="text-sm text-gray-600">
                                            Farmer: {product.farmer_name || "Admin"}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            Location: {product.location || "Not specified"}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            Brand: {product.brand || "Not specified"}
                                        </p>

                                        <p className="mt-3 text-xl font-bold text-green-700">
                                            Rs. {product.price}
                                            <span className="text-sm font-normal text-gray-500">
                                                {" "}/ {product.unit || "unit"}
                                            </span>
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            Available: {product.quantity} {product.unit}
                                        </p>

                                        <p className="mt-2 text-sm text-gray-600">
                                            {product.description}
                                        </p>

                                        <p className={`mt-2 text-sm font-semibold ${
                                            product.stockStatus === "Out of Stock"
                                                ? "text-red-600"
                                                : "text-green-700"
                                        }`}>
                                            {product.stockStatus || "Available"}
                                        </p>

                                        <button
                                            onClick={() => addToCart(product)}
                                            disabled={
                                                Number(product.quantity) <= 0 ||
                                                product.stockStatus === "Out of Stock"
                                            }
                                            className="mt-4 w-full rounded-lg bg-green-700 py-2.5 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                                        >
                                            🛒 Add to Cart
                                        </button>

                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* NO PRODUCTS */}
                    {!loading && !error && filteredProducts.length === 0 && (
                        <div className="py-12 text-center text-gray-500">
                            <p className="text-lg font-semibold">
                                No products found.
                            </p>
                            <p className="mt-1 text-sm">
                                Try another product name, farmer name, or category.
                            </p>
                        </div>
                    )}

                </section>

                {/* CART SECTION */}
                <section id="cart" className="mt-16">

                    <h2 className="mb-5 text-2xl font-bold text-gray-800">
                        My Shopping Cart
                    </h2>

                    {cartLoading ? (
                        <p className="text-gray-500">Loading cart...</p>
                    ) : cart.length === 0 ? (
                        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                            Your cart is empty.
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                            <table className="w-full text-left">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-4">Product</th>
                                        <th className="p-4">Price</th>
                                        <th className="p-4">Quantity</th>
                                        <th className="p-4">Total</th>
                                        <th className="p-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {cart.map((item) => (
                                        <tr
                                            key={item.cart_item_id}
                                            className="border-t"
                                        >
                                            <td className="p-4 font-medium">
                                                {item.name}
                                            </td>

                                            <td className="p-4">
                                                Rs. {item.price}
                                            </td>

                                            <td className="p-4">
                                                {item.cart_quantity}
                                            </td>

                                            <td className="p-4 font-semibold">
                                                Rs. {
                                                    Number(item.price) *
                                                    Number(item.cart_quantity)
                                                }
                                            </td>

                                            <td className="p-4">
                                                <button
                                                    onClick={() =>
                                                        removeFromCart(item.cart_item_id)
                                                    }
                                                    className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="border-t p-4 text-right">
                                <p className="text-xl font-bold text-green-800">
                                    Total: Rs. {
                                        cart.reduce(
                                            (total, item) =>
                                                total +
                                                Number(item.price) *
                                                Number(item.cart_quantity),
                                            0
                                        )
                                    }
                                </p>
                            </div>
                        </div>
                    )}

                </section>

            </main>

        

        </div>
    );
}

export default Customer;
