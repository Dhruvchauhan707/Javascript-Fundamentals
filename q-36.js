//Read a user's optional profile city and provide a default city if it is missing.

let user = {
    name: "Dhruv",
    profile: {
        city: "Bhavnagar"
    }
};

let city = user.profile?.city ?? "Ahmedabad";

console.log(city);


/*
What I Learned:
1. Optional chaining (?.) safely accesses nested object properties.
2. It prevents errors when a property is null or undefined.
3. Nullish coalescing (??) provides a default value.
4. The ?? operator works only with null and undefined.
5. We can combine ?. and ?? to safely read optional data.
*/