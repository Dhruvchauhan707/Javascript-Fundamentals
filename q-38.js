//Convert a user object into JSON text and parse it back into an object.

let user = {
    name: "Dhruv",
    age: 20,
    course: "BCA"
};

// Convert object into JSON string
let jsonData = JSON.stringify(user);

// Convert JSON string back into object
let parsedData = JSON.parse(jsonData);

console.log("Original Object:", user);
console.log("JSON String:", jsonData);
console.log("Parsed Object:", parsedData);


/*
What I Learned:
1. JSON stands for JavaScript Object Notation.
2. JSON.stringify() converts a JavaScript value into a JSON string.
3. JSON.parse() converts a valid JSON string into a JavaScript value.
4. JSON is commonly used for exchanging data between frontend and backend.
5. JSON strings use double quotes for property names and string values.
*/