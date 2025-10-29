import express from "express";
import cors from "cors";
import departmentRoutes from "./router/departmentRoutes.js";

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

// Puerto del servicio
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Department Service running on port ${PORT}`);
});
