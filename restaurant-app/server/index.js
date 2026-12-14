import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Restaurant API is running",
    database: mongoose.connection.readyState === 1 ? "connected" : "demo mode"
  });
});

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(error => console.error("MongoDB connection failed; demo mode is available:", error.message));
}

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
