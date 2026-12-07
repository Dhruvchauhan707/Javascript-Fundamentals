//Fetch a public API, check the response, convert it to JSON, and print the data.
async function getUsers() {
    try {
        // Fetch data from public API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check whether the response is successful
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert response into JSON
        const users = await response.json();

        // Print the data
        console.log(users);

    } catch (error) {
        console.log("Something went wrong:", error.message);
    }
}

getUsers();



/*
What I Learned:
1. fetch() is used to communicate with APIs.
2. fetch() returns a Promise.
3. response.ok checks whether an HTTP response is successful.
4. response.json() converts API response data into JavaScript data.
5. async/await makes API calls easier to handle.
6. try/catch handles API and network errors.
*/