
const factorial = (n) => {
    
    if (isNaN(n) || n < 0 || !Number.isInteger(n)) {
        throw new Error("Input must be a non-negative integer.");
    }

    
    if (n === 0) return 1;

   
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
};


const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Enter a non-negative integer: ", function(input) {
    try {
       
        let num = parseInt(input);
        
       
        let result = factorial(num);
        console.log(`The factorial of ${num} is: ${result}`);
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }

    rl.close(); 
});
