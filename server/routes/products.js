import express from "express";
import jwt from "jsonwebtoken";
import Product from "../models/Product.js";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// Middleware to verify token
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ msg: "Invalid token" });
    req.user = user;
    next();
  });
}

// GET all or by location
router.get("/", auth, async (req, res) => {
  const { location } = req.query;
  const query = location && location !== "All" ? { location } : {};
  const products = await Product.find(query);
  res.json(products);
});

// POST add product
router.post("/", auth, async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// PUT update product
router.put("/:id", auth, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

// DELETE (remove or reduce quantity)
router.delete("/:id", auth, async (req, res) => {
  const { quantityToRemove } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ msg: "Not found" });

  if (quantityToRemove && quantityToRemove < product.quantity)
    product.quantity -= quantityToRemove;
  else await Product.findByIdAndDelete(req.params.id);

  await product.save();
  res.json({ msg: "Updated or deleted", product });
});

export default router;
