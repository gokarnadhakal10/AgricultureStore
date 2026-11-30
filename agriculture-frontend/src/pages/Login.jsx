
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: '',
    });
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    // Role Validation
    if (!formData.role) {
      newErrors.role = 'Please select your role';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle Login Submission


const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Login failed");
            return;
        }

        // Save login information
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login successful!");

        // Redirect according to database role
        switch (data.user.role.toUpperCase()) {

            case "ADMIN":
                navigate("/admin");
                break;

            case "FARMER":
                navigate("/farmer-dashboard");
                break;

            case "CUSTOMER":
                navigate("/customer-dashboard");
                break;

            default:
                alert("Invalid user role");
        }

    } catch (error) {
        console.error("Login error:", error);
        alert("Unable to connect to server");
    }
};







    // Temporary frontend demonstration only
    alert('Login form submitted successfully!');

    console.log('Login Details:', formData);

    // Backend authentication will be connected later.
    // Navigate according to role after backend authentication.

    // Example:
    // if (formData.role === 'ADMIN') navigate('/admin');
    // else if (formData.role === 'FARMER') navigate('/farmer');
    // else navigate('/customer');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-green-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-green-800">
            Welcome Back!
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your Online Agriculture Store account
          </p>

        </div>

        <form onSubmit={handleSubmit} noValidate>


          {/* Email */}
          <div className="mb-5">

            <label className="block text-gray-700 font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-600 focus:ring-green-100'
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="mb-5">

            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full border rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 ${
                  errors.password
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-green-600 focus:ring-green-100'
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm font-semibold text-green-700 hover:text-green-900"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}

          </div>

          {/* Role */}
          <div className="mb-6">

            <label className="block text-gray-700 font-semibold mb-2">
              Login As
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 ${
                errors.role
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-600 focus:ring-green-100'
              }`}
            >

              <option value="">Select your role</option>
              <option value="FARMER">Farmer</option>
              <option value="CUSTOMER">Customer</option>
              <option value="ADMIN">Admin</option>

            </select>

            {errors.role && (
              <p className="text-red-500 text-sm mt-1">
                {errors.role}
              </p>
            )}

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-800 transition duration-300 shadow-md"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-gray-600 mt-6">

          Don't have an account?{' '}

          <Link
            to="/register"
            className="text-green-700 font-bold hover:underline"
          >
            Register Now
          </Link>

        </p>

      </div>

    </div>
  );


export default Login;
