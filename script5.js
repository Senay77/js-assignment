
function average(num1, num2) {
    
    if (isNaN(num1) || isNaN(num2)) {
        throw new Error("Both inputs must be valid numbers.");
    }

    
    return (num1 + num2) / 2;
}


const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Enter the first number: ", function(input1) {
    rl.question("Enter the second number: ", function(input2) {
        try {
            
            let num1 = parseFloat(input1);
            let num2 = parseFloat(input2);

           
            let result = average(num1, num2);
            console.log(`The average of ${num1} and ${num2} is: ${result}`);
        } catch (error) {
            console.log(`❌ Error: ${error.message}`);
        }

        rl.close(); 
    });
});
