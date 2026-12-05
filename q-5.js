//Copy a number and an object into new variables. Change each copy and compare the results.

// Primitive value
let a = 10;
let b = a;

b = 20;

// Object reference
const user1 = {
  num: a,
};

const user2 = user1;

user2.num = 50;

console.log("Primitive Values:");
console.log("a =", a);
console.log("b =", b);

console.log("Object Values:");
console.log("user1 =", user1);
console.log("user2 =", user2);



/*
What I Learned:
1. Primitive values are copied by value.
2. Changing a copied primitive variable does not affect the original.
3. Objects are assigned by reference.
4. Two variables can point to the same object.
5. Changing an object through one variable affects the other variable.
6. const prevents reassignment of the object variable, but does not prevent modifying its properties.
*/