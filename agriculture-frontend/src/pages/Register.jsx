
import { useState } from 'react';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    age: '',
    password: '',
    confirmPassword: '',
    gender: '',
    role: '',
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });

    // Clear error when user edits a field
    setErrors({
      ...errors,
      [name]: '',
    });

    setSuccess('');
  };

  // Validate all form fields
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (!/^[a-zA-Z\s.'-]{2,60}$/.test(formData.name.trim())) {
      newErrors.name = 'Enter a valid name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const phone = formData.phone.replace(/[\s-]/g, '');

      if (!/^(?:\+977)?9\d{9}$/.test(phone)) {
        newErrors.phone =
          'Enter a valid 10-digit Nepal mobile number';
      }
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length < 5) {
      newErrors.address = 'Address must be at least 5 characters';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (
      Number(formData.age) < 13 ||
      Number(formData.age) > 120
    ) {
      newErrors.age = 'Age must be between 13 and 120';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (
      !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(
        formData.password
      )
    ) {
      newErrors.password =
        'Include uppercase, lowercase, number and special character';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select your gender';
    }

    if (!formData.role) {
      newErrors.role = 'Please select your role';
    }

    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(
        'Your form is valid! You can now connect it to your backend.'
      );

      console.log('Registration Data:', formData);
    }
  };

  const inputStyle =
    'w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100';

  const labelStyle = 'mb-2 block font-semibold text-gray-700';

  const errorStyle = 'mt-1 text-sm text-red-600';

  return (
    <div className="min-h-screen bg-green-50 px-4 py-10">

      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-xl sm:p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-green-800">
            Create Your Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join our Online Agriculture Store
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* Name */}
          <div className="mb-5">
            <label className={labelStyle}>
              Full Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputStyle}
            />

            {errors.name && (
              <p className={errorStyle}>{errors.name}</p>
            )}
          </div>

          {/* Email and Phone */}
          <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className={labelStyle}>
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className={inputStyle}
              />

              {errors.email && (
                <p className={errorStyle}>{errors.email}</p>
              )}
            </div>

            <div>
              <label className={labelStyle}>
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="98XXXXXXXX"
                className={inputStyle}
              />

              {errors.phone && (
                <p className={errorStyle}>{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="mb-5">
            <label className={labelStyle}>
              Address *
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your full address (city, district, province)"
              rows="3"
              className={inputStyle}
            />

            {errors.address && (
              <p className={errorStyle}>{errors.address}</p>
            )}
          </div>

          {/* Age and Gender */}
          <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className={labelStyle}>
                Age *
              </label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                min="13"
                max="120"
                className={inputStyle}
              />

              {errors.age && (
                <p className={errorStyle}>{errors.age}</p>
              )}
            </div>

            <div>
              <label className={labelStyle}>
                Gender *
              </label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={inputStyle}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">
                  Prefer not to say
                </option>
              </select>

              {errors.gender && (
                <p className={errorStyle}>{errors.gender}</p>
              )}
            </div>
          </div>

          {/* Role */}
          <div className="mb-5">
            <label className={labelStyle}>
              Register As *
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Select Your Role</option>
              <option value="FARMER">Farmer</option>
              <option value="CUSTOMER">Customer</option>
            </select>

            {errors.role && (
              <p className={errorStyle}>{errors.role}</p>
            )}

            <p className="mt-2 text-sm text-gray-500">
              Choose Farmer if you want to sell agricultural
              products, or Customer if you want to purchase them.
            </p>
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className={labelStyle}>
              Password *
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a strong password"
              className={inputStyle}
            />

            <p className="mt-2 text-xs text-gray-500">
              Minimum 8 characters with uppercase, lowercase,
              number and special character.
            </p>

            {errors.password && (
              <p className={errorStyle}>{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label className={labelStyle}>
              Confirm Password *
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Enter your password again"
              className={inputStyle}
            />

            {errors.confirmPassword && (
              <p className={errorStyle}>
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div className="mb-6">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-600">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 accent-green-700"
              />

              <span>
                I agree to the Terms and Conditions and Privacy
                Policy.
              </span>
            </label>

            {errors.terms && (
              <p className={errorStyle}>{errors.terms}</p>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-5 rounded-lg border border-green-300 bg-green-100 p-4 text-center text-green-800">
              {success}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-green-700 py-3 font-bold text-white transition duration-300 hover:bg-green-800 hover:shadow-lg active:scale-[0.99]"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="mt-6 text-center text-gray-600">
            Already have an account?{' '}
            <a
              href="/login"
              className="font-semibold text-green-700 hover:underline"
            >
              Login Here
            </a>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
