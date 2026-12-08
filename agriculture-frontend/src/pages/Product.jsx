
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const API_URL = "http://localhost:5000";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(`${API_URL}/api/products`);
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch products");
            }

            setProducts(data.products || []);

        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const categories = [
        "All",
        ...new Set(products.map((p) => p.category).filter(Boolean))
    ];

    const filteredProducts = products.filter((product) => {
        const searchMatch =
            product.name?.toLowerCase().includes(search.toLowerCase()) ||
            product.category?.toLowerCase().includes(search.toLowerCase()) ||
            product.farmer_name?.toLowerCase().includes(search.toLowerCase());

        const categoryMatch =
            category === "All" || product.category === category;

        return searchMatch && categoryMatch;
    });

    const getImageUrl = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) return image;

        return `${API_URL}/uploads/products/${image.split("/").pop()}`;
    };

    return (
        <div className="min-h-screen bg-gray-50 px-5 md:px-12 py-10">

            {/* HEADER */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-green-800">
                    Our Products
                </h1>

                <p className="text-gray-600 mt-3">
                    Discover fresh agricultural products directly from farmers.
                </p>
            </div>

            {/* SEARCH AND CATEGORY */}
            <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">

                <input
                    type="text"
                    placeholder="Search product or farmer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-3 w-full md:w-2/3 outline-none focus:ring-2 focus:ring-green-500"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-3 outline-none"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

            </div>

            {/* PRODUCT COUNT */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">
                    Available Products
                </h2>

                <span className="text-gray-600">
                    {filteredProducts.length} Products
                </span>
            </div>

            {/* LOADING */}
            {loading && (
                <p className="text-center text-green-700 py-10">
                    Loading products...
                </p>
            )}

            {/* ERROR */}
            {!loading && error && (
                <div className="text-center py-10">
                    <p className="text-red-600">{error}</p>

                    <button
                        onClick={fetchProducts}
                        className="mt-4 bg-green-700 text-white px-6 py-2 rounded-lg"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* PRODUCTS */}
            {!loading && !error && (
                filteredProducts.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                        {filteredProducts.map((product) => (

                            <div
                                key={product.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
                            >

                                {/* IMAGE */}
                                <div className="h-52 bg-gray-100">
                                    {product.image ? (
                                        <img
                                            src={getImageUrl(product.image)}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-gray-400">
                                            No Image
                                        </div>
                                    )}
                                </div>

                                {/* DETAILS */}
                                <div className="p-5">

                                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                                        {product.category}
                                    </span>

                                    <h3 className="text-xl font-bold mt-3">
                                        {product.name}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-2">
                                        Farmer: {product.farmer_name || "Admin"}
                                    </p>

                                    <p className="text-gray-500 text-sm">
                                        Location: {product.location || "Not specified"}
                                    </p>

                                    <div className="mt-4">
                                        <p className="text-2xl font-bold text-green-700">
                                            Rs. {Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Per {product.unit}
                                        </p>
                                    </div>

                                    <p className="text-sm text-gray-600 mt-3">
                                        Quantity: {product.quantity} {product.unit}
                                    </p>

                                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                                        {product.description}
                                    </p>

                                    <Link
                                        to="/login"
                                        className="block text-center mt-5 bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg transition"
                                    >
                                        View Product
                                    </Link>

                                </div>
                            </div>

                        ))}

                    </div>

                ) : (
                    <div className="text-center py-16">
                        <h3 className="text-xl font-semibold text-gray-700">
                            No Products Found
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Try another product name or category.
                        </p>
                    </div>
                )
            )}

        </div>
    );
};

export default Products;
