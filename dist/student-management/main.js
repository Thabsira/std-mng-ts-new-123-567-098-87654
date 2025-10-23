"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const StudentController_1 = require("./controllers/StudentController");
const StudentService_1 = require("./services/StudentService");
(async () => {
    const studentService = new StudentService_1.StudentService();
    const studentController = new StudentController_1.StudentController(studentService); // Dependency Injection
    await studentController.createStudent({ name: "Thabsira", age: 21, course: "Computer Science" });
    await studentController.createStudent({ name: "Aisha", age: 22, course: "Information Tech" });
    console.log("\nAll Students:");
    await studentController.getAllStudents();
    console.log("\nUpdating Student (ID 1):");
    await studentController.updateStudent(1, { name: "Thabsira Mariyam", age: 22, course: "AI & Data Science" });
    console.log("\nAfter Update:");
    await studentController.getAllStudents();
    console.log("\nDeleting Student (ID 2):");
    await studentController.deleteStudent(2);
    console.log("\nAfter Deletion:");
    await studentController.getAllStudents();
})();
