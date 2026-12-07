//Parse invalid JSON inside try/catch and print a friendly error.
const jsonData = '{"name": "Dhruv", "age": }';

try {
    const user = JSON.parse(jsonData);
    console.log(user);
} catch (error) {
    console.log("Sorry! Invalid JSON data. Please check your JSON format.");
}

/*
What I Learned:
1. JSON.parse() converts JSON strings into JavaScript objects.
2. Invalid JSON causes JSON.parse() to throw an error.
3. try block contains code that may produce an error.
4. catch block handles errors.
5. try...catch prevents unexpected errors from stopping normal program execution.
*/