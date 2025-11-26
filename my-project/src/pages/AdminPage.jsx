import React, { useState } from "react";
import axios from "axios";

const AdminProductUpload = () => {
  const [productData, setProductData] = useState({
    name: "",
    price: "",
    quantity: "",
    description: "",
    category: "",
    instock: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setProductData({
      ...productData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image upload + preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProductData({ ...productData, image: file });
    setPreview(URL.createObjectURL(file));
  };

  // Submit product to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.keys(productData).forEach((key) => {
        formData.append(key, productData[key]);
      });

      const res = await axios.post(
        "http://localhost:5000/api/admin/add-product",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setMessage("Product uploaded successfully!");
      console.log(res.data);

      // Reset form
      setProductData({
        name: "",
        price: "",
        quantity: "",
        description: "",
        category: "",
        instock: "",
        image: null,
      });
      setPreview(null);
    } catch (err) {
      console.error(err);
      setMessage("Error uploading product.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
        🛒 Admin Dashboard – Upload New Product
      </h1>

      {message && (
        <p className="text-center mb-4 text-lg text-blue-600">{message}</p>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 space-y-5"
      >
        {/* Product Name */}
        <div>
          <label className="font-semibold">Product Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2 mt-1"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="font-semibold">Price (₦)</label>
          <input
            type="number"
            name="price"
            value={productData.price}
            onChange={handleChange}
            className="w-full border rounded-md p-2 mt-1"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="font-semibold">Category</label>
          <input
            type="text"
            name="category"
            value={productData.category}
            onChange={handleChange}
            className="w-full border rounded-md p-2 mt-1"
            required
          />
        </div>

        {/* Stock */}
        <div>
          <label className="font-semibold">Stock Quantity</label>
          <input
            type="number"
            name="stock"
            value={productData.stock}
            onChange={handleChange}
            className="w-full border rounded-md p-2 mt-1"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-md p-2 mt-1"
            required
          ></textarea>
        </div>

        {/* Image Upload */}
        <div>
          <label className="font-semibold">Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-md p-2 mt-1"
            required
          />

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-3 w-40 h-40 object-cover rounded-lg shadow"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg transition font-semibold"
        >
          Upload Product
        </button>
      </form>
    </div>
  );
};

export default AdminProductUpload;
