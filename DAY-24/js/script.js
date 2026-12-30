const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const list = document.querySelector("ul");
const image = document.querySelector("img");
const pageBody = document.querySelector("body");

paragraph.style.color = "purple";
heading.classList.add("highlight");

heading.classList.toggle("highlight"); 
heading.classList.toggle("highlight"); 
paragraph.classList.add("highlight");
paragraph.classList.remove("highlight"); 

image.src = "Idris.jpeg";

const item = document.createElement("li");
item.textContent = "A new list item added by JS";
list.append(item);

heading.textContent = "Feeling Productive!";
pageBody.classList.add("happy-mood");
