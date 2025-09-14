import mongoose from "mongoose";
import dotenv from "dotenv";

// Models import
import User from "./models/User.js";
import Pet from "./models/Pet.js";
import Product from "./models/Product.js";

dotenv.config();

// ✅ DB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected for seeding...");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

// ✅ Seed Data
const seedData = async () => {
  try {
    // Purana data clean
    await User.deleteMany();
    await Pet.deleteMany();
    await Product.deleteMany();
    console.log("🧹 Old data deleted...");

    // Users
    const users = await User.insertMany([
      { name: "Admin User", email: "admin@example.com", password: "123456" },
      { name: "John Doe", email: "john@example.com", password: "123456" },
    ]);
    console.log("👤 Users seeded...");

    // Pets
    const pets = await Pet.insertMany([
      {
        name: "Buddy",
        species: "Dog",
        breed: "Labrador",
        age: 3,
        gender: "Male",
        owner: users[1]._id,
      },
      {
        name: "Milo",
        species: "Cat",
        breed: "Persian",
        age: 2,
        gender: "Female",
        owner: users[1]._id,
      },
    ]);
    console.log("🐶 Pets seeded...");

    // Products
    const products = await Product.insertMany([
      { name: "Dog Food", price: 20, stock: 50 },
      { name: "Cat Toy", price: 10, stock: 100 },
    ]);
    console.log("🛒 Products seeded...");

    console.log("🌱 Database Seeding Completed!");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

// ✅ Run Seeder
connectDB().then(() => seedData());
