//Extract name and city from a user object using destructuring.

let user = {
    name: "Dhruv",
    age: 20,
    city: "Bhavnagar"
};

// Object Destructuring
let { name, city } = user;

console.log(name);
console.log(city);


/*
What I Learned:
1. Destructuring is an ES6 feature.
2. Object destructuring extracts properties from an object.
3. We use curly braces {} for object destructuring.
4. Property names should match the object keys.
5. We can extract multiple properties in one line.
*/