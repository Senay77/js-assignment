

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let number, age; 

rl.question("Enter a number: ", function(numberInput) {

    number = parseFloat(numberInput);

  
    if (number > 0) {
        console.log("The number is positive.");
    } else if (number < 0) {
        console.log("The number is negative.");
    } else {
        console.log("The number is zero.");
    }


    rl.question("Enter your age: ", function(ageInput) {
      
        age = parseInt(ageInput);

        
        if (age >= 18) {
            console.log("You are eligible to vote.");
        } else {
            console.log("You are not eligible to vote.");
        }
        rl.close();
    });
});
