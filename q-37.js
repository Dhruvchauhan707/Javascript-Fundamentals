//Remove extra spaces, convert a name to uppercase, and check whether it includes a word.


let name = "   dhruv chauhan   ";

// Remove extra spaces
let cleanName = name.trim();

// Convert to uppercase
let upperName = cleanName.toUpperCase();

// Check whether it includes a word
let hasWord = cleanName.includes("dhruv");

console.log("Clean Name:", cleanName);
console.log("Uppercase Name:", upperName);
console.log("Includes Dhruv:", hasWord);

/*
What I Learned:
1. trim() removes whitespace from the beginning and end of a string.
2. toUpperCase() converts a string into uppercase.
3. includes() checks whether a string contains a specific word.
4. includes() returns a boolean value.
5. JavaScript strings are immutable, so these methods do not modify the original string.
*/