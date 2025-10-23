"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const Student_1 = require("../models/Student");
class StudentService {
    constructor() {
        this.students = [];
        this.nextId = 1;
    }
    async createStudent(req) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const student = new Student_1.Student(this.nextId++, req.name, req.age, req.course);
                this.students.push(student);
                resolve({
                    success: true,
                    message: "Student created successfully",
                    data: student,
                });
            }, 500);
        });
    }
    async getAllStudents() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: "Fetched all students",
                    data: this.students,
                });
            }, 500);
        });
    }
    async updateStudent(id, req) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const student = this.students.find((s) => s.id === id);
                if (!student) {
                    reject({ success: false, message: "Student not found" });
                    return;
                }
                student.name = req.name;
                student.age = req.age;
                student.course = req.course;
                resolve({
                    success: true,
                    message: "Student updated successfully",
                    data: student,
                });
            }, 500);
        });
    }
    async deleteStudent(id) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = this.students.findIndex((s) => s.id === id);
                if (index === -1) {
                    reject({ success: false, message: "Student not found" });
                    return;
                }
                this.students.splice(index, 1);
                resolve({
                    success: true,
                    message: "Student deleted successfully",
                });
            }, 500);
        });
    }
}
exports.StudentService = StudentService;
