//Predict the output order of console.log, setTimeout, and Promise.then.

console.log("1. Start");

setTimeout(() => {
    console.log("2. setTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise");
});

console.log("4. End");


/*
What I Learned:
1. Synchronous code executes first.
2. Promise.then() callbacks are microtasks.
3. setTimeout() callbacks are tasks (macrotasks).
4. Microtasks execute before the next task.
5. Event Loop manages asynchronous JavaScript execution.
6. setTimeout(..., 0) does not mean immediate execution.
*/