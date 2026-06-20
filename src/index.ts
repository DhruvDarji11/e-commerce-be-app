require("dotenv").config();
import express, { Express, Request, Response } from "express";
import productRoutes from "./router/product.routes";
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.use("/api/products", productRoutes);
// This is the critical part keeping the script alive:
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
