console.log("Hello, JavaScript!");

// Store personal details using const and let
const fullName = "Idris";
let age = 27;
const likesCoding = true;

// Check and print the data type of each variable
console.log(typeof fullName);    
console.log(typeof age);         
console.log(typeof likesCoding); 

// Combine text and variables into a sentence
const intro = `Hi, my name is ${fullName} and I am ${age} years old.`;
console.log(intro);

// Simple math calculations
const currentYear = 2026;
const birthYear = currentYear - age;
console.log(`I was born around ${birthYear}.`);

// Update a 'let' variable
age = age + 1;
console.log(`Next year, I will be ${age}.`);

// Check remainder using %
console.log(10 % 3); 
