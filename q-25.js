//Test accessing a `var` variable before its declaration, then compare with `let`.

//console.log(example);//undefined
//var example="abcd";

console.log(example);
let example="abcd";//throw error "Cannot access 'example' before initialization".


/*
What I Learned:
1. Hoisting is JavaScript's behaviour of processing declarations before code execution.
2. var declarations are hoisted and initialized with undefined.
3. let declarations are also hoisted but remain uninitialized.
4. Accessing a let variable before initialization causes a ReferenceError.
5. Temporal Dead Zone (TDZ) is the period before a let or const variable is initialized.
6. var does not have a Temporal Dead Zone.
7. It is generally recommended to declare variables before accessing them.
*/