import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce";

const seedData = async () => {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany();
  await Order.deleteMany();

  const products = await Product.insertMany([
    { name: "Modern Sofa", price: 120000, stock: 10, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
    { name: "Wooden Chair", price: 35000, stock: 20, image: "https://images.unsplash.com/photo-1616627560951-0ec3e3b3f4b1" },
  ]);

  await Order.insertMany([
    { product: products[0]._id, quantity: 2, status: "Delivered" },
    { product: products[1]._id, quantity: 4, status: "Pending" },
  ]);

  console.log("✅ Sample data seeded!");
  mongoose.connection.close();
};

seedData();
