// Create a Promise
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise completed successfully!");
    }, 2000);
});

// Create an async function
async function getResult() {
    let result = await myPromise;
    console.log(result);
}

// Call the function
getResult();

/*
What I Learned:
1. async is used to create asynchronous functions.
2. await waits for a Promise to settle.
3. await returns the fulfilled value of a Promise.
4. We can store the result of a Promise in a variable.
5. async/await makes asynchronous code easier to read.
*/