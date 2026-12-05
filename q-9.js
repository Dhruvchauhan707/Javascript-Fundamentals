//Check the results of `5 == "5"` and `5 === "5"`.

console.log(5=="5");//it cheack only values
console.log(5==="5");// it cheacks both datatype and value


/*
What I Learned:
1. == is called the loose equality operator.
2. == compares values after possible type conversion.
3. === is called the strict equality operator.
4. === compares both value and data type.
5. 5 == "5" returns true because JavaScript converts the string into a number.
6. 5 === "5" returns false because their data types are different.
7. Strict equality (===) is generally preferred in JavaScript.
*/