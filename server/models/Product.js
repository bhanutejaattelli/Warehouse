import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  rate: Number,
  unitType: { type: String, enum: ["case", "piece", "bag"] },
  location: { type: String, enum: ["Warehouse A", "Warehouse B", "Warehouse C"] },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Product", productSchema);
