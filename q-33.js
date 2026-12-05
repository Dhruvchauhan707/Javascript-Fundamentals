//Create a student object with name, course, and a method that introduces the student.

let student = {
    name: "Dhruv",
    course: "BCA",

    introduce: function() {
        console.log(`Hello, my name is ${this.name} and I am studying ${this.course}.`);
    }
};

student.introduce();

/*
What I Learned:
1. Objects store data in key-value pairs.
2. Object properties store values.
3. A function inside an object is called a method.
4. The this keyword refers to the current object in this method call.
5. We can access object properties using dot notation.
6. We can call an object method using objectName.methodName().
*/