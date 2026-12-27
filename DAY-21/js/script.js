const ageInput = prompt("Enter your age:");
const age = Number(ageInput);

if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}

const score = Number(prompt("Enter your test score (0 - 100):"));

if (score >= 70) {
  console.log("Grade: A");
} else if (score >= 60) {
  console.log("Grade: B");
} else if (score >= 50) {
  console.log("Grade: C");
} else if (score >= 45) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

const username = "admin";
const password = "123";
if (username === "admin" && password === "123") {
  console.log("Login successful!");
}

const day = "Saturday";
if (day === "Saturday" || day === "Sunday") {
  console.log("It is the weekend!");
}

const isRaining = false;
if (!isRaining) {
  console.log("You don't need an umbrella.");
}

