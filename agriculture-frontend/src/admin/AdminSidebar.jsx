import { NavLink } from "react-router";

function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/admin" },
    { name: "Manage Users", path: "/admin/users" },
    { name: "Manage Products", path: "/admin/products" },
    { name: "Manage Orders", path: "/admin/orders" },
    { name: "Categories", path: "/admin/categories" },
    { name: "Reports", path: "/admin/reports" },
    { name: "Settings", path: "/admin/settings" },
  ];

  return (
    <div className="w-64 min-h-screen bg-green-900 text-white p-5">
      {/* Admin title */}
      <h2 className="text-2xl font-bold mb-8">
        Welcome Admin
      </h2>

      {/* Sidebar menu */}
      <nav className="flex flex-col gap-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-green-600 text-white font-bold"
                  : "text-green-100 hover:bg-green-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default AdminSidebar;