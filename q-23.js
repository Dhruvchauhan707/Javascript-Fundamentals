//Create a function with a default greeting 

const greating = (name="guest")=> {

    console.log(`welcome ${name}`);


}
greating();

/*
What I Learned:
1. A default parameter provides a default value when no argument is passed.
2. Default parameters are written using the = operator.
3. If an argument is provided, the provided value is used.
4. If no argument is provided, the default value is used.
5. Default parameters can be used with arrow functions.
6. Template literals can be used to create dynamic messages.
*/