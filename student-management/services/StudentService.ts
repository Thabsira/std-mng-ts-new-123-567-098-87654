


import { Student } from "../models/Student";
import { StudentRequest } from "../models/StudentRequest";
import { StudentResponse } from "../models/StudentResponse";

export class StudentService {
  private students: Student[] = [];
  private nextId = 1;

  async createStudent(req: StudentRequest): Promise<StudentResponse> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const student = new Student(this.nextId++, req.name, req.age, req.course);
        this.students.push(student);
        resolve({
          success: true,
          message: "Student created successfully",
          data: student,
        });
      }, 500);
    });
  }

  async getAllStudents(): Promise<StudentResponse> {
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

  async updateStudent(id: number, req: StudentRequest): Promise<StudentResponse> {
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

  async deleteStudent(id: number): Promise<StudentResponse> {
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
