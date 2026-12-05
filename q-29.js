//Convert `[1, 2, 3, 4]` into `[2, 4, 6, 8]` using map.

let numbers = [1, 2, 3, 4];

let result = numbers.map((num) => {
    return num * 2;
});

console.log(result);


/*
What I Learned:
1. map() is an array method.
2. It executes a callback function for every array element.
3. It returns a new array.
4. It does not modify the original array.
5. We can use map() to transform array elements.
*/