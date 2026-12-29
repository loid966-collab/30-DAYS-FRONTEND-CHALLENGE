function greet(name = "friend") {
  console.log(`Hello, ${name}!`);
}

greet("Idris"); 
greet("Ahmad");   
greet();        

function add(a, b) {
  return a + b;
}

const sum = add(5, 10);
console.log("Sum:", sum);

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

console.log("Discounted price:", calculateDiscount(5000, 10));

function isAdult(age) {
  return age >= 18;
}

if (isAdult(20)) {
  console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}

const addArrow = (a, b) => a + b;
console.log("Arrow add result:", addArrow(8, 12));

function checkScope() {
  const insideVariable = "You cannot see me outside";
}

checkScope();
console.log(insideVariable);
