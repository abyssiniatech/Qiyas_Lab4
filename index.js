"use strict";
// const name:string="Surafel Mengist";
// console.log(name);
// // 2 numbers in typescript
// const num1:number=34;
// console.log(num1);
Object.defineProperty(exports, "__esModule", { value: true });
// import {  isStudent } from "./models/student.model";
// import { Temporal } from "@js-temporal/polyfill";
// import { student } from "./models/student.model";
// const student: student = {
// id: "STU-001", name: "Hana Tadesse", enrollmentDate: Temporal.Now.instant(), };
// // Try these what does the compiler say?
// student.id = "STU-999"; //first error
// console.log(student.gpa?.toFixed(2));  //second error 
// console.log(student.gpa?.toFixed(2) ?? "not yet grade");
// function processStudent(raw: unknown) {
// if (isStudent(raw)) {
// const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
// console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
// } else {
// console.error("Invalid student data received");
// }
// }
// // Step 3 Test It
// processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// // Prints: Student Hana GPA: 3.70
// processStudent(42);
// primitive types 
let name = "surafel";
let age = 26;
let isActive = true;
// run the primitive types 
console.log(name);
console.log(age);
console.log(isActive);
// 2.array in typescript
let numbers = [1, 45, 23, 47, 67];
numbers.push(100);
const result = numbers.map((index) => console.log(index));
console.log(`Run Code`);
// 3.tuple types
let user = ["Alice", 25];
console.log(user);
const users = {
    id: "s01",
    name: "Surafel mengist",
    age: 28
};
console.log(users.id);
console.log(users.name);
console.log(users.age);
// 5.union type
let studentId;
studentId = '12';
studentId = "welcome";
// class in typescript
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    greet() {
        return `Hi ${this.name}`;
    }
}
const person1 = new Person("hello these is typescript");
console.log(person1.name);
