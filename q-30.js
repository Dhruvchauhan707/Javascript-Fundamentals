//From an array of ages, keep only values that are 18 or above.

let ages = [12, 18, 25, 16, 30, 15, 21];

let adults = ages.filter((age) => {
    return age >= 18;
});

console.log(adults);    


/*
What I Learned:
1. filter() is an array method.
2. It checks every element using a callback function.
3. It returns a new array containing elements that pass the condition.
4. It does not modify the original array.
5. We use filter() to select specific elements from an array.
*/