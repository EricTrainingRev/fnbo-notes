/*
    One of the more common data structures you will
    use in JS is arrays. Anytime you need to group data together
    you can store that data inside an array. Arrays in JS keep
    their order as you add and remove elements, and they allow
    you to access those elements by their index position. Arrays
    are 0 indexed, so that means the first element in the array
    will have an index of 0, then the second element will have an 
    index of 1, so on so forth.
*/

// arrays can store multiple types of data: see below
let names = ["Billy", "Sally", "Slagathor", 10];
/*
    Depending on what value we want to see, we can change the index 
    provided to change the value injected:
    - 0 = Billy
    - 1 = Sally
    - 2 = Slagathor
    - 3 = 10
*/
console.log(`Hello ${names[3]}`);

// this tells us how many elements are in the array
console.log(names.length);

// this adds an element to the end of the array
names.push("Teddy");
console.log(names[4]);

// this removes an element from the end of the array
console.log(names.pop());
console.log(names[4]);

// reverse will reverse the order of all elements: this affects the array permanently 
console.log(names.reverse());
console.log(names);

/*
    Whenever you need to iterate across all elements in an array you
    can use an enhanced for loop: this loop while run once for every
    item in the array
*/
for(let name of names){
    console.log(`Hello ${name}`);
}

// regular way of doing this
for(let i = 0; i < names.length; i++){
    console.log(`Hello ${names[i]}`);
}