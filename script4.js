

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Enter a number to find all prime numbers up to that limit: ", function(input) {
  let limit = parseInt(input);

  if (isNaN(limit) || limit <= 1) {
    console.log("❌ Please enter a valid number greater than 1.");
  } else {
    console.log(`📘 Prime numbers up to ${limit}:`);

    
    for (let num = 2; num <= limit; num++) {
      let isPrime = true;

      
      for (let i = 2; i < num; i++) {
        if (num % i === 0) {
          isPrime = false; 
          break;
        }
      }

      
      if (isPrime) {
        console.log(num);
      }
    }
  }

  rl.close(); 
});
