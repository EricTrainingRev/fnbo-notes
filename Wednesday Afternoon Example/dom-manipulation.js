/*
    When using JS to manipulate the DOM the general workflow will be 
    like this
    - Step 1: create the element you want to add to your web page
    - Step 2: add the required data to your element
    - Step 3: add your element to the DOM
*/

// Step 1: create element
let header = document.createElement("h1");

// Step 2: add details
header.textContent = "Welcome to my page!";

// Step 3: inject into page

// we can grab the body element by its tag name
let pageBody = document.getElementsByTagName("body");

console.log(pageBody);

// we need to get the body out of the array
let body = pageBody[0];

// we append the header into the body
body.appendChild(header);

/*
    Typically you will not be appending elements into the body of the page
    directly: containers such as divs, mains, headers, etc. would be 
    where you inject your elements
*/

// An easy way to access your elements is to target them by their id
let divContainer = document.getElementById("container");

// step 1
let paragraph = document.createElement("p");
// step 2
paragraph.textContent = "I am so glad you are here!";
paragraph.id = "greeting"
// step 3
divContainer.appendChild(paragraph);

/*
    To delete elements from the page you can target the parent element
    and use the removeChild function
*/

divContainer.removeChild(paragraph);

let elementToRemove = document.getElementById("toRemove");
body.removeChild(elementToRemove);