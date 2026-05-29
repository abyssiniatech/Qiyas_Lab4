// const name:string="Surafel Mengist";
// console.log(name);
// // 2 numbers in typescript
// const num1:number=34;
// console.log(num1);

import {  isStudent } from "./models/student.model";
import { Temporal } from "@js-temporal/polyfill";
import { student } from "./models/student.model";
const student: student = {
id: "STU-001", name: "Hana Tadesse", enrollmentDate: Temporal.Now.instant(), };
// Try these what does the compiler say?
student.id = "STU-999"; //first error
console.log(student.gpa?.toFixed(2));  //second error 
console.log(student.gpa?.toFixed(2) ?? "not yet grade");

function processStudent(raw: unknown) {
if (isStudent(raw)) {
const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
} else {
console.error("Invalid student data received");
}
}
// Step 3 Test It
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// Prints: Student Hana GPA: 3.70
processStudent(42);
