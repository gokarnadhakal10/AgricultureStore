
import React, { useState } from "react";

const Customer = () => {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // Sample products
  const products = [
    {
      id: 1,
      name: "Fresh Apple",
      price: 150,
      unit: "kg",
      image:
        "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
    },
    {
      id: 2,
      name: "Organic Tomato",
      price: 100,
      unit: "kg",
      image:
        "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
    },
    {
      id: 3,
      name: "Fresh Cabbage",
      price: 80,
      unit: "kg",
      image:
        "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500",
    },
    {
      id: 4,
      name: "Fresh Carrot",
      price: 70,
      unit: "kg",
      image:
        "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
    },
  ];

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
    alert(`${product.name} added to cart!`);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 md:flex">

      {/* SIDEBAR */}
      <aside className="w-full bg-green-950 text-white md:fixed md:inset-y-0 md:left-0 md:w-64">
        <div className="p-6 text-center">
          <h1 className="text-3xl font-bold text-green-400">
            🌿 AgriStore
          </h1>
          <p className="text-sm text-gray-300">
            Fresh & Healthy
          </p>
        </div>

        {/* Customer Profile */}
        <div className="border-b border-green-800 p-5 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-700 text-4xl">
            👤
          </div>
          <h2 className="mt-3 text-lg font-semibold">
            Welcome, Customer
          </h2>
          <p className="text-sm text-gray-300">
            Customer Account
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-2 p-4 md:block">
          <a href="#dashboard" className="block rounded-lg bg-green-700 px-4 py-3 font-medium hover:bg-green-600">
            🏠 Dashboard
          </a>

          <a href="#products" className="block rounded-lg px-4 py-3 hover:bg-green-800">
            🥬 My Products
          </a>

          <a href="#orders" className="block rounded-lg px-4 py-3 hover:bg-green-800">
            📦 My Orders
          </a>

          <a href="#farmer" className="block rounded-lg px-4 py-3 hover:bg-green-800">
            👨‍🌾 Farmer Details
          </a>

          <a href="#payments" className="block rounded-lg px-4 py-3 hover:bg-green-800">
            💳 Payments
          </a>

          <a href="#profile" className="block rounded-lg px-4 py-3 hover:bg-green-800">
            👤 My Profile
          </a>

          <a href="/login" className="block rounded-lg px-4 py-3 hover:bg-red-700">
            🚪 Logout
          </a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="w-full p-4 md:ml-64 md:p-8">

        {/* TOP HEADER */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-green-950">
              Customer Dashboard
            </h1>
            <p className="text-gray-500">
              Welcome back! Shop fresh and healthy products.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="rounded-lg bg-white px-4 py-2 shadow">
              🛒 Cart ({cart.length})
            </span>
            <span className="text-2xl">🔔</span>
          </div>
        </header>

        {/* HERO SECTION */}
        <section
          id="dashboard"
          className="mb-8 rounded-2xl bg-linear-to-r from-green-900 to-green-600 p-8 text-white shadow-lg"
        >
          <h2 className="text-3xl font-bold">
            Fresh from Our Farms!
          </h2>
          <p className="mt-3 max-w-xl text-green-100">
            Buy fresh fruits and vegetables directly from local
            farmers. Enjoy healthy food at affordable prices.
          </p>

          <a
            href="#products"
            className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-green-800 hover:bg-green-100"
          >
            Start Shopping →
          </a>
        </section>

        {/* SUMMARY CARDS */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">3</h2>
            <p className="mt-2 text-sm text-green-600">View Orders →</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Cart Items</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {cart.length}
            </h2>
            <p className="mt-2 text-sm text-blue-600">Shopping Cart</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Total Spent</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              Rs. 4,500
            </h2>
            <p className="mt-2 text-sm text-orange-500">View Payments →</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Favorite Farmer</p>
            <h2 className="mt-2 text-xl font-bold text-purple-700">
              Ramesh Sharma
            </h2>
            <p className="mt-2 text-sm text-purple-600">View Details →</p>
          </div>

        </section>

        {/* PRODUCTS SECTION */}
        <section id="products" className="mb-8 rounded-xl bg-white p-6 shadow-sm">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-green-950">
              🥬 Our Products
            </h2>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-600 sm:w-64"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-40 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="font-bold text-gray-800">
                    {product.name}
                  </h3>

                  <p className="my-2 text-lg font-semibold text-green-700">
                    Rs. {product.price}/{product.unit}
                  </p>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full rounded-lg bg-green-700 py-2 font-semibold text-white hover:bg-green-800"
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="py-6 text-center text-gray-500">
              No products found.
            </p>
          )}

        </section>

        {/* FARMER DETAILS */}
        <section id="farmer" className="mb-8 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-2xl font-bold text-green-950">
            👨‍🌾 Our Farmer
          </h2>

          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-green-100 text-6xl">
              👨‍🌾
            </div>

            <div>
              <h3 className="text-xl font-bold">Ramesh Sharma</h3>
              <p className="mt-1 text-green-700">Organic Farmer</p>
              <p className="mt-2 text-gray-600">📞 +977 9812345678</p>
              <p className="text-gray-600">📍 Kavre, Nepal</p>
              <p className="mt-2 text-yellow-500">⭐⭐⭐⭐⭐ 4.8/5</p>

              <p className="mt-2 text-gray-600">
                Growing fresh and organic vegetables using
                sustainable farming methods.
              </p>
            </div>
          </div>
        </section>

        {/* ORDERS SECTION */}
        <section id="orders" className="mb-8 overflow-x-auto rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-2xl font-bold text-green-950">
            📦 My Orders
          </h2>

          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-green-100">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Product</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Payment</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="p-3">#1003</td>
                <td className="p-3">Fresh Apple (2kg)</td>
                <td className="p-3">Rs. 300</td>
                <td className="p-3 text-green-700">Delivered</td>
                <td className="p-3 text-green-700">Paid</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">#1002</td>
                <td className="p-3">Organic Tomato (5kg)</td>
                <td className="p-3">Rs. 500</td>
                <td className="p-3 text-orange-500">Processing</td>
                <td className="p-3 text-orange-500">Pending</td>
              </tr>

              <tr>
                <td className="p-3">#1001</td>
                <td className="p-3">Cabbage (3kg)</td>
                <td className="p-3">Rs. 240</td>
                <td className="p-3 text-green-700">Delivered</td>
                <td className="p-3 text-green-700">Paid</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* PAYMENT SECTION */}
        <section id="payments" className="mb-8 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-2xl font-bold text-green-950">
            💳 Payment Methods
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="rounded-xl border p-5 text-center">
              <h3 className="text-xl font-bold text-green-700">
                eSewa
              </h3>
              <p className="mt-2 text-gray-500">
                Pay using your eSewa wallet.
              </p>
            </div>

            <div className="rounded-xl border p-5 text-center">
              <h3 className="text-xl font-bold text-purple-700">
                Khalti
              </h3>
              <p className="mt-2 text-gray-500">
                Pay using your Khalti wallet.
              </p>
            </div>

          </div>

          <button className="mt-5 w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800">
            Proceed to Payment →
          </button>
        </section>

        {/* PROFILE SECTION */}
        <section id="profile" className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-2xl font-bold text-green-950">
            👤 My Profile
          </h2>
          <p className="text-gray-600">Customer Name: Customer</p>
          <p className="text-gray-600">Email: customer@example.com</p>
          <p className="text-gray-600">Role: Customer</p>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 py-5 text-center text-gray-500">
          © 2026 AgriStore. All Rights Reserved.
        </footer>

      </main>
    </div>
  );
};

export default Customer;
