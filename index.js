"use strict";
// const name:string="Surafel Mengist";
// console.log(name);
// // 2 numbers in typescript
// const num1:number=34;
// console.log(num1);
Object.defineProperty(exports, "__esModule", { value: true });
const student_model_1 = require("./models/student.model");
const polyfill_1 = require("@js-temporal/polyfill");
const student = {
    id: "STU-001", name: "Hana Tadesse", enrollmentDate: polyfill_1.Temporal.Now.instant(),
};
// Try these what does the compiler say?
student.id = "STU-999"; //first error
console.log(student.gpa?.toFixed(2)); //second error 
console.log(student.gpa?.toFixed(2) ?? "not yet grade");
function processStudent(raw) {
    if ((0, student_model_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
// Step 3 Test It
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// Prints: Student Hana GPA: 3.70
processStudent(42);
