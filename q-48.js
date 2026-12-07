//Create an object with a name and a method that prints the name using this.

const user = {
    name: "Dhruv",

    printName: function () {
        console.log(this.name);
    }
};

// Call the method
user.printName();

/*
What I Learned:
1. Objects can contain properties and methods.
2. A method is a function defined inside an object.
3. The this keyword refers to the calling object in a regular method.
4. this.name accesses the name property of the current object.
5. Arrow functions do not have their own this.
*/