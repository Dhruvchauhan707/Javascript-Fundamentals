//Check the type of a string, number, array, object, and null.

// String
let name = "dhruv";

// Number
let age = 20;

// Array
let marks = [70, 56, 83];

// Boolean
let isPassed = true;

// Object
let student = {
  name: "Dhruv",
  age: 20,
};

// Null
let address = null;

console.log(typeof name);
console.log(typeof age);
console.log(typeof marks);
console.log(typeof isPassed);
console.log(typeof student);
console.log(typeof address);




/*
What I Learned:
1. typeof is used to check the data type of a value.
2. String returns "string".
3. Number returns "number".
4. Boolean returns "boolean".
5. Array returns "object" when using typeof.
6. Normal objects return "object".
7. Null also returns "object" because of a historical JavaScript behaviour.
8. Array.isArray() is used to identify arrays correctly.
*/