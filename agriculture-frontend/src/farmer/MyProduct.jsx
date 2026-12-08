
import { useEffect, useState } from "react";

function ManageProduct() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get logged-in farmer information
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const farmerId = user?.id;

    useEffect(() => {
        const fetchProducts = async () => {
            if (!farmerId) {
                setError("Farmer information not found. Please login again.");
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:5000/api/farmer-products/${farmerId}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Unable to fetch products");
                }

                setProducts(data.products);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [farmerId]);

    // Calculate total remaining stock
    const totalStock = products.reduce(
        (total, product) => total + Number(product.quantity || 0),
        0
    );

    const availableProducts = products.filter(
        (product) => Number(product.quantity) > 0
    ).length;

    if (loading) {
        return (
            <div className="text-center py-20 text-lg">
                Loading your products...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-600 py-10">
                {error}
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-green-800">
                    My Products
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your products and monitor your remaining stock.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

                <div className="bg-white shadow rounded-xl p-6 border-l-4 border-green-600">
                    <p className="text-gray-500">Total Products</p>
                    <h2 className="text-3xl font-bold text-green-700 mt-2">
                        {products.length}
                    </h2>
                </div>

                <div className="bg-white shadow rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="text-gray-500">Available Products</p>
                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {availableProducts}
                    </h2>
                </div>

                <div className="bg-white shadow rounded-xl p-6 border-l-4 border-orange-500">
                    <p className="text-gray-500">Total Remaining Stock</p>
                    <h2 className="text-3xl font-bold text-orange-600 mt-2">
                        {totalStock}
                    </h2>
                </div>

            </div>

            {/* Products Table */}
            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-5 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Your Product List
                    </h2>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-gray-500 text-lg">
                            You have not added any products yet.
                        </p>
                    </div>
                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-green-100 text-green-900">
                                <tr>
                                    <th className="p-4">Product</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Remaining Stock</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {products.map((product) => (

                                    <tr
                                        key={product.id}
                                        className="border-b hover:bg-green-50"
                                    >

                                        <td className="p-4 font-medium">
                                            <div className="flex items-center gap-3">

                                                {product.image && (
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="w-12 h-12 object-cover rounded-lg"
                                                    />
                                                )}

                                                {product.name}
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            {product.category}
                                        </td>

                                        <td className="p-4">
                                            Rs. {product.price}
                                        </td>

                                        <td className="p-4 font-semibold">
                                            {product.quantity} {product.unit}
                                        </td>

                                        <td className="p-4">
                                            {Number(product.quantity) > 0 ? (
                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                    Available
                                                </span>
                                            ) : (
                                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                                                    Out of Stock
                                                </span>
                                            )}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default ManageProduct;
