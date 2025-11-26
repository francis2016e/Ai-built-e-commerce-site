import React from 'react'
import { useState } from "react";
import axios from "axios";


const AddProducts = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  // ✅ handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ handle image file upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file)); // image preview
  };

  // ✅ handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.entries(product).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (image) formData.append("image", image);

      // send request to backend API
      const res = await axios.post("http://localhost:5000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage(res.data.message || "✅ Product added successfully!");
      setProduct({ name: "", price: "", category: "", description: "", stock: "" });
      setImage(null);
      setPreview(null);
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Failed to add product");
    }
  };


  return (
    
      <>
  
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
        🍓 Add New Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="border p-2 w-full rounded focus:outline-green-500"
          required
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price (₦)"
          className="border p-2 w-full rounded focus:outline-green-500"
          required
        />

        {/* Category */}
        <input
          type="text"
          name="category"
          value={product.category}
          onChange={handleChange}
          placeholder="Category (e.g., Fruit, Beverage)"
          className="border p-2 w-full rounded focus:outline-green-500"
          required
        />

        {/* Description */}
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Product Description"
          className="border p-2 w-full rounded h-24 focus:outline-green-500"
        />

        {/* Stock */}
        <input
          type="number"
          name="stock"
          value={product.stock}
          onChange={handleChange}
          placeholder="Stock Quantity"
          className="border p-2 w-full rounded focus:outline-green-500"
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border p-2 w-full rounded"
        />

        {/* Image Preview */}
        {preview && (
          <div className="mt-3 text-center">
            <img
              src={preview}
              alt="Preview"
              className="h-40 w-40 mx-auto rounded-lg object-cover border"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700 transition"
        >
          Add Product
        </button>
      </form>

      {message && (
        <p className="text-center mt-4 font-medium text-blue-600">{message}</p>
      )}
    </div>
    </>
  );
}

export default AddProducts