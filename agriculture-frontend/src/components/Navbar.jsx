import { Link } from 'react-router';

function Navbar() {
  return (
    <nav className="sticky top-0 z-50  bg-green-500 text-white px-8 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Online Agriculture Store
      </h1>

      <div className="flex gap-6 items-center">

        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>

        <Link
          to="/register"
          className="bg-yellow-400 text-green-900 px-4 py-2 rounded-lg font-semibold"
        >
          Register
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;