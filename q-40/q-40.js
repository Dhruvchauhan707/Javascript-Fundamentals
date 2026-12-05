// Select button and paragraph
let button = document.querySelector("#myButton");
let message = document.querySelector("#message");

// Add click event listener
button.addEventListener("click", function() {
    message.textContent = "Button clicked successfully!";
});