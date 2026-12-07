//Create a counter function that remembers its count between calls.
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

// Create counter
const counter = createCounter();

// Call multiple times
counter();
counter();
counter();
counter();


/*
What I Learned:
1. Closure allows a function to remember its outer scope.
2. An inner function can access variables from its outer function.
3. Variables inside closures maintain their values between calls.
4. A function can return another function.
5. Closures are useful for counters and private variables.
*/