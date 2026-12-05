//Copy an array and combine it with another array using spread syntax.

let frontend = ["HTML", "CSS", "JavaScript"];

let frontendCopy = [...frontend];

let backend = ["Node.js", "Express.js", "MongoDB"];

let allTechnologies = [...frontendCopy, ...backend];

console.log("Original Array:", frontend);
console.log("Copied Array:", frontendCopy);
console.log("Combined Array:", allTechnologies);


/*
What I Learned:
1. Spread syntax (...) is an ES6 feature.
2. It expands elements of an iterable like an array.
3. We can copy an array using [...array].
4. We can combine multiple arrays using spread syntax.
5. Spread creates a shallow copy of an array.
6. The original array remains unchanged when we modify the copied array's top-level elements.
*/