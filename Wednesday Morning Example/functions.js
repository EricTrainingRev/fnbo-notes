/*
    Functions are a great way of organizing and reusing our code. Any time
    you have some code that is needed in multiple places or always is
    executed together you can wrap it inside of a function and call the
    function instead of re-writing the code everywhere you need it
*/

function nameOfFunction(){
    // code to execute goes here
}

let people = ["Billy", "Sally", "Slagathor"];

function goThroughNames(names){
    for(let name of names){
        console.log(name);
    }
}

goThroughNames(people);

let newPeople = ["Teddy", "Salazar", "Slytherin"];

goThroughNames(newPeople);