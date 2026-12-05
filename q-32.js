//Find the first score above 80, check if any score is below 35, and whether all scores are numbers.

let scores = [45, 90, 32, 75, 88];

let firstScore = scores.find(score => score > 80);

let hasLowScore = scores.some(score => score < 35);

let allNumbers = scores.every(score => typeof score === "number");

console.log("First score above 80:", firstScore);
console.log("Any score below 35:", hasLowScore);
console.log("All scores are numbers:", allNumbers);


/*
What I Learned:
1. find() returns the first element that satisfies a condition.
2. some() checks whether at least one element satisfies a condition.
3. every() checks whether all elements satisfy a condition.
4. some() and every() return boolean values.
5. find() returns undefined if no matching element is found.
*/