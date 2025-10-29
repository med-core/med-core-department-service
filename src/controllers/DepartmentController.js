import DepartmentService from "../services/departmentService.js";
import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient();

  export const createDepartment = async (req, res) => {
    try {
      const { name, description } = req.body;
      const department = await DepartmentService.createDepartment({ name, description });
      res.status(201).json(department);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  export const getAllDepartments = async(req, res) => {
    try {
      const departments = await DepartmentService.getAllDepartments();
      res.json(departments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  export const getDepartmentById = async(req, res) => {
    try {
      const { id } = req.params;
      const department = await DepartmentService.getDepartmentById(id);
      if (!department) return res.status(404).json({ error: "Department not found" });
      res.json(department);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  export const updateDepartment = async(req, res) => {
    try {
      const { id } = req.params;
      const data = req.body;
      const updated = await DepartmentService.updateDepartment(id, data);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  export const deleteDepartment = async(req, res) => {
    try {
      const { id } = req.params;
      await DepartmentService.deleteDepartment(id);
      res.json({ message: "Department deleted successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

export const findOrCreateDepartment = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "El nombre del departamento es obligatorio" });
    }

    const normalized = name.trim().toUpperCase();

    // Buscar si ya existe (case-insensitive)
    let department = await prisma.departments.findFirst({
      where: { name: { equals: normalized, mode: "insensitive" } },
    });

    // Crear si no existe
    if (!department) {
      department = await prisma.departments.create({
        data: { name: normalized },
      });
      console.log(`Departamento creado: ${department.name}`);
    } else {
      console.log(`Departamento encontrado: ${department.name}`);
    }

    return res.status(200).json({
      id: department.id,
      name: department.name,
    });

  } catch (error) {
    console.error("❌ Error en findOrCreateDepartment:", error);
    return res.status(500).json({
      message: "Error interno al buscar o crear departamento",
      error: error.message,
    });
  }
};
