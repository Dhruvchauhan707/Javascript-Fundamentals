// Create a function that accepts another function and calls it after printing a message.

function welcome(callback) {
    console.log("Welcome to JavaScript!");

    callback();
}

function message() {
    console.log("Keep learning JavaScript!");
}

welcome(message);


/*
What I Learned:
1. A function can be passed as an argument to another function.
2. A function passed as an argument is called a callback function.
3. Callback functions can be executed inside another function.
4. callback() executes the received function.
5. We pass a function reference using its name without parentheses.
6. Callbacks help create reusable and flexible functions.
*/

