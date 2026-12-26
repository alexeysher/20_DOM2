const name = document.querySelector("#name");
const button = document.querySelector("#show");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
    const trimmedName = name.value.trim();
    message.textContent = trimmedName === "" ? "Enter your name" : `Hello, ${trimmedName}`;
})
