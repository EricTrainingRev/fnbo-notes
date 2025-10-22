/*
    Anytime you want to reuse data you should save it
    in a variable: there are three ways to initialize
    variables
    - let   let should be used when the value of the 
            variable may change

    - const const should be used when the value of
            the variable should not change

    - var   var is similar to let in that the value
            being initialized can change. Where it 
            differs is that variables initialized with
            var are "hoisted".
*/

/*
    In JavaScript, when a resource is "hoisted" that
    means the initialization of the variable is moved
    to the top of the script.
*/

// you can almost image that the line of code "var personName" happens here
console.log(`Hello ${personName} from js file!`); // personName = undefined

console.log(`${personName} is a swell guy`); // personName = undefined

console.log(`${personName} is a good friend`) // personName = undefined

var personName = "Bill"; // value is finally assigned

console.log(`Has the name been set?: ${personName}`);// personName = Bill

/*
    Whenever you have a variable that has a value that can change
    you should use the let keyword to initialize it. This can be 
    numbers changing, new string values, entirely new references, etc.
*/

let num = 0;

num = 10 + 5;

console.log(num);

/*
    use const to initialize your variable when you have a value that
    is not or should not change. A common naming convention for const
    variables is to use all capital letters
*/

const PORT = 3001;

/*
    Whenever you need to loop your code you can make use of for loops
    and while loops. For loops are useful when you know how many times
    you want your loop to occur. While loops are useful when your loop
    needs to run an arbitrary number of times and is typically controlled
    by some state check
*/

// When you know how many times you want to loop, a for loop gives you
// the tools to control the flow of execution
/*
    The components of the for loop:
    - let i = 0     This creates our control variable and sets its value to 1
    - i < 5         This tells our loop to continue until i is no longer less than 5
    - i++           This tells our loop to increase the value of i by 1 after each loop
*/
for(let i = 0; i < 5; i++){
    console.log("Hello world");
}

/*
    Anytime you need to loop an uncertain number of times, a while loop
    might be the right choice. A while loop only requires one value: a 
    boolean. This can be provided by a variable, a function call, a 
    logical check, whatever returns a boolean
*/
let loopContinue = true;
let controlNumber = 0;
while(loopContinue){
    console.log("loop is continuing");
    if(controlNumber == 2){
        loopContinue = false;
    }
    controlNumber++;
}

/*
    Anytime you need to make a determination for the path of execution
    you can use if statements. This statements make a logical check
    and execute code, or prevent code from executing, based on the results
    of the check
*/

// this is terrible to do, don't do it
if(true){
    console.log("Since we hard-coded a true result, this will print");
}

if (false){
    console.log("We should not see this in the console");
}

// if you need to execute either-or block of code, use an else statement

let triggerIfBlock = false;

if(triggerIfBlock){
    console.log("This code is in the if block");
} else {
    console.log("This code is in the else block");
}

/*
    Whenever you have multiple logical checks you could make you can
    use else if blocks for the extra checks you make
*/

const value = 2;

if(value < 5){
    console.log(`${value} is less than 5`);
} else if (value > 5){
    console.log(`${value} is greater than 5`);
} else {
    console.log(`${value} is 5`);
}