import { useState } from "react";
import Sidebar from "./SideBar";

/* ------------------------------------------------------------------
   Sample data. Later, replace these with data from your Node API
   (for example with fetch or axios inside useEffect).
------------------------------------------------------------------- */
const weeklySales = [
  { day: "Sun", sold: 38, received: 30 },
  { day: "Mon", sold: 52, received: 44 },
  { day: "Tue", sold: 45, received: 40 },
  { day: "Wed", sold: 70, received: 58 },
  { day: "Thu", sold: 62, received: 55 },
  { day: "Fri", sold: 88, received: 76 },
  { day: "Sat", sold: 74, received: 60 },
];

const startProducts = [
  { id: 1, name: "Tomato", price: 80, unit: "kg", sold: 860, left: 340 },
  { id: 2, name: "Cauliflower", price: 65, unit: "kg", sold: 710, left: 90 },
  { id: 3, name: "Potato", price: 55, unit: "kg", sold: 900, left: 2100 },
  { id: 4, name: "Rice", price: 110, unit: "kg", sold: 550, left: 1450 },
];

const payments = [
  { id: 1, customer: "Sita Devi Thapa", amount: 2400, method: "eSewa QR", status: "Paid" },
  { id: 2, customer: "Hari Prasad Adhikari", amount: 12800, method: "Cash", status: "Paid" },
  { id: 3, customer: "Maya Gurung", amount: 5150, method: "Khalti", status: "Pending" },
  { id: 4, customer: "Kamala Rai", amount: 3300, method: "Credit", status: "Overdue" },
];

const customers = [
  { id: 1, name: "Hari Prasad Adhikari", orders: 9, total: 61400 },
  { id: 2, name: "Sita Devi Thapa", orders: 14, total: 48200 },
  { id: 3, name: "Bishnu Karki", orders: 6, total: 39800 },
];

const supplies = [
  { id: 1, name: "Urea fertilizer, 50 kg", price: 1850 },
  { id: 2, name: "Hybrid tomato seed, 100 g", price: 1200 },
  { id: 3, name: "Drip irrigation kit", price: 6400 },
  { id: 4, name: "Neem bio-pesticide, 1 L", price: 780 },
];

/* ------------------------------------------------------------------
   Small helpers
------------------------------------------------------------------- */
// Show numbers like Rs 4,82,500 (Nepali style)
const rs = (n) => "Rs " + Number(n).toLocaleString("en-IN");

// Pick a color for the payment status badge
const statusColor = {
  Paid: "bg-green-100 text-green-800",
  Pending: "bg-amber-100 text-amber-800",
  Overdue: "bg-red-100 text-red-800",
};

// Stock level: low when less than 30% of everything we had is left
function stockInfo(p) {
  const total = p.sold + p.left;
  const percent = Math.round((p.left / total) * 100);
  if (percent < 15) return { percent, label: "Critical", bar: "bg-red-600" };
  if (percent < 30) return { percent, label: "Low", bar: "bg-amber-500" };
  return { percent, label: "Good", bar: "bg-green-700" };
}

// A white box used by every section
function Card({ title, subtitle, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-bold">{title}</h2>
      {subtitle && <p className="mb-4 text-sm text-gray-600">{subtitle}</p>}
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------
   Main page
------------------------------------------------------------------- */
export default function FarmerDashboard() {
  const [products, setProducts] = useState(startProducts);
  const [qrAmount, setQrAmount] = useState(2400);
  const [cart, setCart] = useState([]); // supplies the farmer wants to buy

  // form state for "Add product"
  const [form, setForm] = useState({ name: "", unit: "kg", price: "", stock: "" });

  // ----- numbers for the top cards -----
  const totalSales = 482500;
  const income = 364200;
  const pending = payments
    .filter((p) => p.status !== "Paid")
    .reduce((sum, p) => sum + p.amount, 0);
  const lowStockCount = products.filter((p) => stockInfo(p).label !== "Good").length;

  const cards = [
    { label: "Total sales this month", value: rs(totalSales) },
    { label: "Income received", value: rs(income) },
    { label: "Payments pending", value: rs(pending) },
    { label: "Low stock items", value: lowStockCount },
  ];

  // ----- actions -----
  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addProduct(e) {
    e.preventDefault();
    if (!form.name || !form.price) return; // name and price are required

    const newProduct = {
      id: Date.now(),
      name: form.name,
      unit: form.unit,
      price: Number(form.price),
      sold: 0,
      left: Number(form.stock) || 0,
    };
    setProducts([...products, newProduct]);
    setForm({ name: "", unit: "kg", price: "", stock: "" });
    // Later: also send it to your server
    // fetch("/api/products", { method: "POST", body: JSON.stringify(newProduct) })
  }

  function changePrice(id, newPrice) {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, price: Number(newPrice) } : p))
    );
  }

  function addToCart(item) {
    setCart([...cart, item]);
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // The text inside the QR code. Your payment provider tells you the real format.
  const qrText = `pay?to=shree-janaki-farm&amount=${qrAmount}`;

  const inputClass =
    "h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-700";

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F5EE] text-gray-900 lg:flex-row">
      <Sidebar activePath="/dashboard" />

      <main className="min-w-0 flex-1 space-y-6 p-4 sm:p-8">
        {/* ---------- Header ---------- */}
        <header>
          <h1 className="text-2xl font-bold">Namaste, Ram Bahadur</h1>
          <p className="text-sm text-gray-600">Here is how your farm store is doing today.</p>
        </header>

        {/* ---------- Top number cards ---------- */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="rounded-2xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-600">{c.label}</p>
              <p className="mt-2 text-2xl font-bold">{c.value}</p>
            </div>
          ))}
        </div>

        {/* ---------- Sales chart and QR ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card title="Sales and income" subtitle="This week, in thousands of rupees">
              {/* Simple bar chart made with divs, no chart library needed */}
              <div className="flex h-48 items-end gap-3">
                {weeklySales.map((d) => (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-40 w-full items-end gap-1">
                      <div
                        className="w-1/2 rounded-t bg-green-700"
                        style={{ height: `${d.sold}%` }}
                        title={`Sold: ${d.sold}k`}
                      />
                      <div
                        className="w-1/2 rounded-t bg-amber-500"
                        style={{ height: `${d.received}%` }}
                        title={`Received: ${d.received}k`}
                      />
                    </div>
                    <span className="text-xs text-gray-600">{d.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-5 text-sm text-gray-600">
                <span><span className="mr-2 inline-block h-3 w-3 rounded bg-green-700" />Sold</span>
                <span><span className="mr-2 inline-block h-3 w-3 rounded bg-amber-500" />Payment received</span>
              </div>
            </Card>
          </div>

          <Card title="Your payment QR" subtitle="Share it so customers can pay online.">
            <div className="flex flex-col items-center gap-3">
              {/* Replace this box with a real QR code.
                  Easy way:  npm install qrcode.react
                  then:      <QRCodeSVG value={qrText} size={160} />   */}
              <div className="flex h-40 w-40 items-center justify-center rounded-xl border-2 border-green-900 text-center text-xs text-gray-600">
                QR code here
              </div>
              <p className="break-all text-center text-xs text-gray-500">{qrText}</p>

              <label className="w-full text-sm font-semibold">
                Amount to request (Rs)
                <input
                  type="number"
                  value={qrAmount}
                  onChange={(e) => setQrAmount(e.target.value)}
                  className={inputClass + " mt-1"}
                />
              </label>

              <div className="flex w-full gap-2">
                <button className="h-11 flex-1 rounded-lg bg-green-700 text-sm font-semibold text-white hover:bg-green-800">
                  Share QR
                </button>
                <button className="h-11 flex-1 rounded-lg border border-gray-300 text-sm font-semibold hover:bg-gray-50">
                  Download
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* ---------- Add product and payments ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card title="Add product and set price">
            <form onSubmit={addProduct} className="mt-3 space-y-3">
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="Product name, e.g. Fresh tomato"
                aria-label="Product name"
                className={inputClass}
              />
              <div className="flex gap-3">
                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleFormChange}
                  aria-label="Unit"
                  className={inputClass}
                >
                  <option value="kg">per kg</option>
                  <option value="dozen">per dozen</option>
                  <option value="bag">per bag</option>
                  <option value="litre">per litre</option>
                </select>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleFormChange}
                  placeholder="Price (Rs)"
                  aria-label="Price"
                  className={inputClass}
                />
              </div>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleFormChange}
                placeholder="Stock quantity"
                aria-label="Stock quantity"
                className={inputClass}
              />
              <button
                type="submit"
                className="h-11 w-full rounded-lg bg-green-700 text-sm font-semibold text-white hover:bg-green-800"
              >
                Save product
              </button>
            </form>
          </Card>

          <div className="lg:col-span-2">
            <Card title="Recent payments" subtitle="Money in from customers, online and cash">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead className="border-b text-gray-600">
                    <tr>
                      <th className="py-2">Customer</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id} className="border-b last:border-0">
                        <td className="py-3 font-semibold">{p.customer}</td>
                        <td>{rs(p.amount)}</td>
                        <td className="text-gray-600">{p.method}</td>
                        <td>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor[p.status]}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>

        {/* ---------- Stock and customers ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card title="Stock, sold and remaining" subtitle="You can change a price right in the table">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b text-gray-600">
                    <tr>
                      <th className="py-2">Product</th>
                      <th>Price</th>
                      <th>Sold</th>
                      <th>Remaining</th>
                      <th>Stock level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => {
                      const info = stockInfo(p);
                      return (
                        <tr key={p.id} className="border-b last:border-0">
                          <td className="py-3 font-semibold">{p.name}</td>
                          <td>
                            <input
                              type="number"
                              value={p.price}
                              onChange={(e) => changePrice(p.id, e.target.value)}
                              aria-label={`Price of ${p.name}`}
                              className="h-9 w-20 rounded border border-gray-300 px-2"
                            />
                            <span className="ml-1 text-gray-600">/ {p.unit}</span>
                          </td>
                          <td>{p.sold}</td>
                          <td className="font-semibold">{p.left}</td>
                          <td>
                            <div className="flex items-center gap-2">
                              <div className="h-2 w-24 rounded-full bg-gray-200">
                                <div
                                  className={`h-2 rounded-full ${info.bar}`}
                                  style={{ width: `${info.percent}%` }}
                                />
                              </div>
                              <span className="text-xs font-semibold">{info.label}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <Card title="Top customers" subtitle="Who buys from you the most">
            <ul>
              {customers.map((c) => (
                <li key={c.id} className="flex items-center justify-between border-b py-3 last:border-0">
                  <div>
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="text-xs text-gray-600">{c.orders} orders</p>
                  </div>
                  <p className="text-sm font-bold">{rs(c.total)}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* ---------- Buy supplies ---------- */}
        <Card title="Buy what your farm needs" subtitle="Seeds, fertilizer, tools and irrigation">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {supplies.map((s) => (
              <div key={s.id} className="flex flex-col gap-3 rounded-xl border border-gray-200 p-4">
                <p className="text-sm font-semibold">{s.name}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="font-bold">{rs(s.price)}</span>
                  <button
                    onClick={() => addToCart(s)}
                    className="h-10 rounded-lg bg-green-700 px-4 text-sm font-semibold text-white hover:bg-green-800"
                  >
                    Add to order
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-green-50 p-4">
              <p className="text-sm">
                <strong>{cart.length}</strong> item(s) in your order, total{" "}
                <strong>{rs(cartTotal)}</strong>
              </p>
              <button
                onClick={() => setCart([])}
                className="text-sm font-semibold text-green-800 underline"
              >
                Clear order
              </button>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
