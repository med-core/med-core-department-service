import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

class DepartmentService {
  async createDepartment(data) {
    return await prisma.departments.create({ data });
  }

  async getAllDepartments() {
    return await prisma.departments.findMany();
  }

  async getDepartmentById(id) {
    return await prisma.departments.findUnique({ where: { id } });
  }

  async updateDepartment(id, data) {
    return await prisma.departments.update({ where: { id }, data });
  }

  async deleteDepartment(id) {
    return await prisma.departments.delete({ where: { id } });
  }
}

export default new DepartmentService();
