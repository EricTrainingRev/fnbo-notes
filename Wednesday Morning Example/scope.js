/*
    When writing our code we need to be aware of the scope
    of our variables. The scope determines where we can use
    the variable we create
*/

// This exists in the global scope: we can use it wherever we want
// in the file
let num = 10;

if(num > 5){
    /*
        anotherNum is defined in this if block, so it is only available
        within the block
    */
    let anotherNum = 5;
    console.log(`${num} is greater than ${anotherNum}`);
}
// this will throw a reference error because anotherNum is not
// available at this point: it is outside the block it was defined in
console.log(anotherNum);