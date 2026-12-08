
import { Routes, Route } from 'react-router';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Product from './pages/Product';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

import AdminDashboard from './admin/AdminDashboard';
import ManageUsers from "./admin/ManageUsers";
import ManageProduct from "./admin/ManageProducts";
import ManageOrder from "./admin/ManageOrders";


import Customer from "./customer/Customer";
import FarmerDashboard from "./farmer/FarmerDashboard";
import AddProduct from "./farmer/AddProduct"
import AddToCart from "./pages/AddToCart";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/products" element={<ManageProduct />} />
        <Route path="/admin/orders" element={<ManageOrder />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
         <Route path="/farmer/AddProduct" element={<AddProduct />} />
        <Route path="/add-to-cart" element={<AddToCart />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
