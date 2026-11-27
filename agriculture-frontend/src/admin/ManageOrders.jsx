
function ManageOrders() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-800">
        Manage Orders
      </h1>

      <p className="mt-2 text-gray-600">
        View, track, update and manage customer orders.
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-green-800 text-white">
            <tr>
              <th className="p-3 border">Order ID</th>
              <th className="p-3 border">Customer</th>
              <th className="p-3 border">Product</th>
              <th className="p-3 border">Total Price</th>
              <th className="p-3 border">Order Date</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="text-center">
              <td className="p-3 border">#1001</td>
              <td className="p-3 border">Ram Sharma</td>
              <td className="p-3 border">Fresh Tomatoes</td>
              <td className="p-3 border">Rs. 500</td>
              <td className="p-3 border">2026-11-25</td>
              <td className="p-3 border">
                <span className="text-yellow-600 font-semibold">
                  Pending
                </span>
              </td>
              <td className="p-3 border">
                <button className="bg-green-700 text-white px-3 py-1 rounded hover:bg-green-800">
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageOrders;
