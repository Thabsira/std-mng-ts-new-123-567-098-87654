"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentController = void 0;
class StudentController {
    constructor(studentService) {
        this.studentService = studentService;
    }
    async createStudent(req) {
        try {
            const result = await this.studentService.createStudent(req);
            console.log(result.message, result.data);
        }
        catch (error) {
            console.error("Error:", error.message);
        }
    }
    async getAllStudents() {
        try {
            const result = await this.studentService.getAllStudents();
            console.table(result.data);
        }
        catch (error) {
            console.error("Error:", error.message);
        }
    }
    async updateStudent(id, req) {
        try {
            const result = await this.studentService.updateStudent(id, req);
            console.log(result.message, result.data);
        }
        catch (error) {
            console.error("Error:", error.message);
        }
    }
    async deleteStudent(id) {
        try {
            const result = await this.studentService.deleteStudent(id);
            console.log(result.message);
        }
        catch (error) {
            console.error("Error:", error.message);
        }
    }
}
exports.StudentController = StudentController;
