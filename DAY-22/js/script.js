const hobbies = ["reading", "football", "coding", "gaming", "cooking"];

console.log(hobbies[0]); 

console.log(hobbies.length); 

hobbies.push("music"); 
hobbies.pop();              
hobbies[1] = "swimming";   

console.log(hobbies);      

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

const number = 7;

for (let i = 1; i <= 12; i++) {
  console.log(number + " x " + i + " = " + (number * i));
}

for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

let count = 5;

while (count > 0) {
  console.log(count);
  count--;
}

console.log("Go!");

const scores = [
  10,
  20,
  30,
  40,
  50
];
let total = 0;

for (const score of scores) {
  total += score;
}

console.log("Total sum:", total);
