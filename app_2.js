let count = 0;
const incButton = document.querySelector("#increase");
const decButton = document.querySelector("#decrease");
const resetButton = document.querySelector("#reset");
const counter = document.querySelector("#counter");

incButton.addEventListener("click", () => {
    count ++;
    counter.textContent = count;
})

decButton.addEventListener("click", () => {
    count--;
    counter.textContent = count;
})

resetButton.addEventListener("click", () => {
    count = 0;
    counter.textContent = count;
})


