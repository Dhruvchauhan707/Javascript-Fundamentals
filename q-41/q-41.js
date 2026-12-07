// Save theme name in localStorage
localStorage.setItem("theme", "dark");

// Read theme name from localStorage
let savedTheme = localStorage.getItem("theme");

console.log("Saved Theme:", savedTheme);


/*
What I Learned:
1. localStorage stores data in the browser.
2. setItem() saves data using key-value pairs.
3. getItem() retrieves stored data.
4. localStorage stores values as strings.
5. Data remains available after refreshing the browser.
6. localStorage is a browser API, not normally available in Node.js.
*/