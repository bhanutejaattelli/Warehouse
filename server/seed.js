import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

async function seed() {
  await Product.deleteMany();
  await User.deleteMany();

  const hash = await bcrypt.hash("password123", 10);
  await new User({ email: "admin@example.com", passwordHash: hash }).save();

  await Product.insertMany([
    { name: "Rice", quantity: 100, rate: 50, unitType: "bag", location: "Warehouse A" },
    { name: "Oil", quantity: 200, rate: 120, unitType: "case", location: "Warehouse B" },
  ]);

  console.log("Database seeded!");
  process.exit();
}

seed();
