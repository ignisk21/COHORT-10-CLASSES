// an error is what happens when javascript can't run your code becaause something went wrong. when an error occurs javascript stops running and shows an error message.

try {
    //code that might gail goes here 
    let result = 10/0;
    console.log(result)
    undefinedFunction() // this will cause an error!
    console.log("This line will NOT run.")
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occured: " + error.message)
}

console.log("The program continues here.")
