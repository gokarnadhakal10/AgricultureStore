import AdminSidebar from "./AdminSidebar";

function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Left sidebar */}
      <AdminSidebar />

      {/* Main dashboard content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-green-900">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-gray-600">
          Welcome to Online Agriculture Store Admin Panel.
        </p>
      </div>

    </div>
  );
}

export default AdminDashboard;