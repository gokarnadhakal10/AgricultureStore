
import { NavLink } from "react-router";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/farmer/FarmerDashboard" },
    { name: "My Products", path: "/farmer/products" },
    { name: "Add Product", path: "/farmer/AddProduct" },
    { name: "Orders", path: "/farmer/orders" },
    { name: "Profile", path: "/farmer/profile" },
    {name:"Product Request",path:"/farmer/ProductRequest"},
    {name:"My Earning ",path:"/farmer/MyEarning"},
    {name:"my Profile",path:"/farmer/MyProfile"},
    {name:"Notification",path:"/farmer/Notification"},
    {name:"Help",path:"/farmer/Help"},
    {name:"logout",path:"/farmer/Logout"}
  ];

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-5">
      <h2 className="text-xl font-bold mb-8">
        Farmer Dashboard
      </h2>

      <ul className="space-y-3">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
