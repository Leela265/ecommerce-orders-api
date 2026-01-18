const express = require("express");
const app = express();
const PORT = 3000

app.use(express.json())

const productRoutes = require("./routes/products.routes");
const orderRoutes = require("./routes/orders.routes");
const analyticsRoutes = require("./routes/analytics.routes");

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "E-commerce API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});