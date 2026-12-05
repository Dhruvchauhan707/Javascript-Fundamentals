// Add an item, remove the last item, and check whether an item exists.

let technologies = ["React.js", "Node.js", "JavaScript"];


// 1. Add an item
technologies.push("MongoDB");

console.log("After adding:", technologies);


// 2. Remove the last item
technologies.pop();

console.log("After removing:", technologies);


// 3. Check whether an item exists
console.log(technologies.includes("React.js"));
console.log(technologies.includes("PHP"));


/*
What I Learned:
1. push() adds a new element at the end of an array.
2. pop() removes the last element from an array.
3. includes() checks whether an element exists in an array.
4. includes() returns true or false.
5. push() and pop() modify the original array.
6. Learned how to add, remove, and search array elements.
*/
