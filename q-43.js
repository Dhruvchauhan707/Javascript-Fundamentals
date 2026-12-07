// Create a Promise

let myPromise = new Promise((resolve, reject) => {
    resolve("Success");
});

// Handle the Promise
myPromise.then((message) => {
    console.log(message);
});

/*
What I Learned:
1. A Promise is an object representing the eventual result of an asynchronous operation.
2. new Promise() creates a Promise.
3. resolve() fulfills a Promise.
4. reject() rejects a Promise.
5. then() handles a fulfilled Promise.
6. A Promise has three states: pending, fulfilled, and rejected.
*/