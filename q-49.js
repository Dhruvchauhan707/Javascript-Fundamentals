//Create a Product class with a name and a method that returns its name.

class Product {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }
}

// Create an object
const product1 = new Product("Laptop");

// Call the method
console.log(product1.getName());


/*
What I Learned:
1. Classes are blueprints for creating objects.
2. The constructor automatically runs when an object is created.
3. The new keyword creates an object from a class.
4. this refers to the current object.
5. Class methods define the behavior of objects.
6. return sends a value back from a method.
*/