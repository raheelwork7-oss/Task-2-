// Shallow Copy 

const { use } = require("react");

// const student = {
//     name : "Ali",
//     age : "18",
//     address: {
//         city : "Karachi"
//     }
// };

// const copy = {...student}
// copy.name = "Ahmed"
// copy.address.city = "Lahore"

// console.log("Original",student);
// console.log("Shallow Copy",copy);



// Deep Copy 

// const student = {
//     name : "Ali",
//     age : "18",
//     address: {
//         city : "Karachi"
//     }
// }; 

// const Deepcopy = structuredClone(student);
// Deepcopy.name = "Ahmed"
// Deepcopy.address.city = "Lahore"

// console.log("Original",student);
// console.log("Deep Copy",Deepcopy);



// Object.assign()

// const user = {
//     name : "Ali",
//     age : "22"
// };

// const copy = Object.assign({},user)
// copy.name = "Hamza"
// copy.age = "25"

// console.log(user);
// console.log(copy);



// Object.keys()

// const student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// console.log(Object.keys(student));



// Object.values()

// const student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// console.log(Object.values(student));



// Object.entries()

// const student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// console.log(Object.entries(student));



// Object.freeze()

// const user = {
//   name: "Ali",
//   age: 20
// };

// Object.freeze(user);

// user.name = "Ahmed";
// user.city = "Karachi";

// console.log(user);



// Object.seal()

// const user = {
//   name: "Ali",
//   age: 20
// };

// Object.seal(user);

// user.age = 25;
// user.city = "Karachi";
// delete user.name;

// console.log(user);



// Closure Practice

// function counter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// const increase = counter();

// increase();
// increase();
// increase();



// Map Practice

// const student = new Map();

// student.set("name", "Ali");
// student.set("age", 20);
// student.set("city", "Karachi");

// console.log(student);
// console.log(student.has("age"));

// student.delete("city");
// console.log(student);

// student.clear();
// console.log(student);



// Set Practice

// const numbers = new Set();

// numbers.add(10);
// numbers.add(20);
// numbers.add(30);
// numbers.add(20);
// numbers.add(10);

// console.log(numbers);
// console.log(numbers.has(30));

// numbers.delete(20);
// console.log(numbers);

// numbers.clear();
// console.log(numbers);