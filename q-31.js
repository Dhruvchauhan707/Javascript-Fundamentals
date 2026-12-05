//Find the total of `[100, 200, 300]` using reduce.

let numbers = [100, 200, 300];

let total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

/*
What I Learned:
1. reduce() is an array method.
2. It executes a callback function for every array element.
3. It combines array elements into a single value.
4. The accumulator stores the previous result.
5. The initial value sets the starting value of the accumulator.
*/