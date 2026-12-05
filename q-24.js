// Create a global variable and a variable inside an if block.

const a = "hello";

if (true) {
    let b = "try";

    console.log(a);
    console.log(b);
}

console.log(a); // Accessible
console.log(b); // ReferenceError


/*
What I Learned:
1. Scope determines where a variable can be accessed.
2. Global variables can be accessed throughout their accessible scope.
3. let variables are block-scoped.
4. const variables are also block-scoped.
5. Variables declared inside an if block using let cannot be accessed outside it.
6. Accessing an out-of-scope variable causes a ReferenceError.
7. var is function-scoped, not block-scoped.
*/