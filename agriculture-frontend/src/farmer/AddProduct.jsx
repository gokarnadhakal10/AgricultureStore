
import { useState } from "react";
import { useNavigate } from "react-router";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    unit: "Kg",
    description: "",
    brand: "",
    stockStatus: "Available",
    location: "",
    image: null,
  });
const navigate = useNavigate();
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProduct((prev) => ({
        ...prev,
        image: file,
      }));

      setPreview(URL.createObjectURL(file));
    }
  };

 
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.image) {
        alert("Please upload a product image.");
        return;
    }

    try {
        // Create FormData for image and product details
        const formData = new FormData();

        formData.append("name", product.name);
        formData.append("category", product.category);
        formData.append("price", product.price);
        formData.append("quantity", product.quantity);
        formData.append("unit", product.unit);
        formData.append("description", product.description);
        formData.append("brand", product.brand);
        formData.append("stockStatus", product.stockStatus);
        formData.append("location", product.location);
        formData.append("image", product.image);

        // Get login token
        const token = localStorage.getItem("token");

      

        const response = await fetch(
    "http://localhost:5000/api/products",
    {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    }
); 
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to add product");
        }

        alert(data.message);

        // Reset form
        setProduct({
            name: "",
            category: "",
            price: "",
            quantity: "",
            unit: "Kg",
            description: "",
            brand: "",
            stockStatus: "Available",
            location: "",
            image: null
        });

        setPreview(null);

        navigate("/farmer");

    } catch (error) {
        console.error("Product submission error:", error);
        alert(error.message);
    }
};


  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Add New Product
        </h1>

        <p className="mt-2 text-gray-500">
          Add your agricultural products to the online marketplace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* BASIC INFORMATION */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-gray-800">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
                placeholder="e.g. Apple , Cabbage"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Category *
              </label>


<select
  name="category"
  value={product.category}
  onChange={handleChange}
  required
  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
>
  <option value="">Select Category</option>

  <option value="Fruit">Fruit</option>
  <option value="Vegetable">Vegetable</option>
  <option value="Grains">Grains</option>
  <option value="Plants & Saplings">Plants & Saplings</option>
  <option value="Poultry Feed">Poultry Feed</option>
  <option value="Seeds">Seeds</option>
  <option value="Fertilizers">Fertilizers</option>
  <option value="Agricultural Tools">Agricultural Tools</option>
  <option value="Animals Feeds">Animals Feeds</option>
  <option value="Other">Other</option>
</select>

            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Brand Name
              </label>

              <input
                type="text"
                name="brand"
                value={product.brand}
                onChange={handleChange}
                placeholder="Enter brand name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Product Location *
              </label>

              <input
                type="text"
                name="location"
                value={product.location}
                onChange={handleChange}
                placeholder="e.g. Dhading, Nepal"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

          </div>
        </div>

        {/* PRODUCT IMAGE */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            Product Image *
          </h2>

          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6">

            {preview ? (
              <img
                src={preview}
                alt="Product Preview"
                className="mb-4 h-52 w-52 rounded-lg object-cover"
              />
            ) : (
              <div className="mb-4 text-center">
                <div className="text-5xl text-green-600">📷</div>
                <p className="mt-3 font-medium text-gray-700">
                  Upload Product Image
                </p>
                <p className="text-sm text-gray-400">
                  PNG, JPG or WEBP
                </p>
              </div>
            )}

            <label className="cursor-pointer rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700">
              Choose Image

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImage}
                className="hidden"
              />
            </label>

          </div>
        </div>

        {/* PRICE AND STOCK */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-gray-800">
            Pricing & Inventory
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Price (NPR) *
              </label>

              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Available Quantity *
              </label>

              <input
                type="number"
                name="quantity"
                value={product.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                min="0"
                step="any"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Unit *
              </label>

              <select
                name="unit"
                value={product.unit}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              >
                <option value="Kg">Kilogram (Kg)</option>
                <option value="Quintal">Quintal</option>
                <option value="Ton">Ton</option>
                <option value="Bag">Bag</option>
                <option value="Piece">Piece</option>
                <option value="Liter">Liter</option>
                <option value="Packet">Packet</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Stock Status
              </label>

              <select
                name="stockStatus"
                value={product.stockStatus}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              >
                <option value="Available">Available</option>
                <option value="Limited Stock">Limited Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            Product Description
          </h2>

          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows="5"
            placeholder="Describe your product, quality, ingredients, benefits, and other details..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
          />
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap justify-end gap-4">

          <button
            type="button"
            onClick={() => {
              setProduct({
                name: "",
                category: "",
                price: "",
                quantity: "",
                unit: "Kg",
                description: "",
                brand: "",
                stockStatus: "Available",
                location: "",
                image: null,
              });
              setPreview(null);
            }}
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
            Reset
          </button>

          <button
            type="submit"
            className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700"
          >
            + Add Product
          </button>

<button
    type="button"
    onClick={() => navigate("/farmer")}
    className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
>
    Back
</button>
        </div>

      </form>
    </div>
  );
}
