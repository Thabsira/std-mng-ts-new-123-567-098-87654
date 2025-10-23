
import { StudentService } from "../services/StudentService";
import { StudentRequest } from "../models/StudentRequest";

export class StudentController {
  constructor(private studentService: StudentService) {}

  async createStudent(req: StudentRequest) {
    try {
      const result = await this.studentService.createStudent(req);
      console.log(result.message, result.data);
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  }

  async getAllStudents() {
    try {
      const result = await this.studentService.getAllStudents();
      console.table(result.data);
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  }

  async updateStudent(id: number, req: StudentRequest) {
    try {
      const result = await this.studentService.updateStudent(id, req);
      console.log(result.message, result.data);
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  }

  async deleteStudent(id: number) {
    try {
      const result = await this.studentService.deleteStudent(id);
      console.log(result.message);
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  }
}
