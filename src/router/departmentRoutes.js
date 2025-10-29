import express from "express";
import * as DepartmentController from "../controllers/DepartmentController.js"

const router = express.Router();

router.post("/", DepartmentController.createDepartment);
router.post("/find-or-create", DepartmentController.findOrCreateDepartment);
router.get("/", DepartmentController.getAllDepartments);
router.get("/:id", DepartmentController.getDepartmentById);
router.put("/:id", DepartmentController.updateDepartment);
router.delete("/:id", DepartmentController.deleteDepartment);

export default router;
