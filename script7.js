
const isPrime = function (n) {

    if (isNaN(n) || n <= 1 || !Number.isInteger(n)) {
        throw new Error("Input must be a positive integer greater than 1.");
    }

    
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false; 
        }
    }

    return true;
};


const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Enter a positive integer: ", function (input) {
    try {
        const num = parseInt(input);

        if (isPrime(num)) {
            console.log(`${num} is a prime number ✅`);
        } else {
            console.log(`${num} is not a prime number ❌`);
        }
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }

    rl.close(); 
});
