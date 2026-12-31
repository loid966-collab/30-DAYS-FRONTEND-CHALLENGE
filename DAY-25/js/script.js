const display = document.querySelector("#count-display");
const addButton = document.querySelector("#add-btn");
const subtractButton = document.querySelector("#subtract-btn");
const resetButton = document.querySelector("#reset-btn");

let count = 0;

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function subtractOne() {
  count = count - 1;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

const liveInput = document.querySelector("#live-name-input");
const livePreview = document.querySelector("#live-preview");

liveInput.addEventListener("input", () => {
  livePreview.textContent = `Hello, ${liveInput.value}!`;
});

const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Stops page reload

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});

