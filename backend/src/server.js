import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB, sequelize } from "./config/db.js";
import "./models/index.js";

import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import storeRoutes from "./routes/store.routes.js";
import ownerRoutes from "./routes/owner.routes.js";

import { createDefaultAdmin } from "./utiles/createadmin.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running + MySQL Connected 🚀");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/owner", ownerRoutes);


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  await sequelize.sync({ alter: true });
  console.log("Database Synced ✅");

  await createDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();