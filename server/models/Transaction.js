import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  change: Number,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Transaction", transactionSchema);
