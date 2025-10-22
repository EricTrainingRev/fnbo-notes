/*
    Our code will fail at some point: this could be caused by us, it could
    be caused by an end user, the more complex the app, the easier it
    is to make mistakes. We can write code to handle these mistakes 
    using try-catch blocks
*/



try{
    /*
        any code you think may fail you can put inside of a try code
        block: if it fails and an error is thrown you can handle it
        in the catch block
    */
    console.log(thisDoesNotExist);
} catch(err){
    /*
        the code you add here will only run if an error occurs in the try
        block: this is where you handle whatever problem happened
    */
   console.error(err); // this will print the stack trace in the console
   console.error(err.name); // if you just want the name you can get it this way
   console.error(err.message);
   console.error(err.fileName); // non-standard, may not show
   console.error(err.lineNumber); // non-standard, may not show
   /*
        The documentation has more details about what you can do with your
        errors: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error#description
   */
}

/*
    If you need to run some code whether or not the try block 
    succeeded, you can use a finally block. These finally blocks
    are useful when you have some code that always needs to run,
    which typically means it is not dependant on what happens in your
    try/catch blocks
*/

try {
    /*
        if you ever want to throw your own error you can use the syntax
        below: keep in mind any code after the error is thrown will not
        be executed. In the example below, if you want to see the console
        log you need to throw the error after it happens
    */
    throw new Error("We threw this manually");
    console.log("Hello Billy!");
} catch(err){
    console.error("uh oh! Something went wrong!");
} finally{
    console.log("This will always run");
}