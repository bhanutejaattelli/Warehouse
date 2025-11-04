import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const all = await Product.find();
  const summary = {
    totalProducts: all.length,
    warehouseA: all.filter(p => p.location === "Warehouse A").reduce((a,b)=>a+b.quantity,0),
    warehouseB: all.filter(p => p.location === "Warehouse B").reduce((a,b)=>a+b.quantity,0),
    warehouseC: all.filter(p => p.location === "Warehouse C").reduce((a,b)=>a+b.quantity,0),
  };
  res.json(summary);
});

export default router;
