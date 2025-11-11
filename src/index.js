import express from "express";
import cors from "cors";
import departmentRoutes from "./router/departmentRoutes.js";
import { connectDB } from "./config/database.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/api/v1/departments", departmentRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "department-service" });
});
app.get("/", (req, res) => {
    res.send("Department microservice funcionando correctamente");
});

// Puerto del servicio
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`Department Service running on port ${PORT}`);
    await connectDB();
});
