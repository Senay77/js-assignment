

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a non-negative number: ", function(input) {
  let number = parseInt(input);

  if (isNaN(number) || number < 0) {
    console.log("❌ Please enter a valid non-negative number.");
  } else {
    let factorial = 1;

    for (let i = 1; i <= number; i++) {
      factorial *= i;
    }

    console.log(`✅ The factorial of ${number} is ${factorial}`);
  }

  rl.question("Enter the number of terms: ", function(input) {
    let n = parseInt(input);

    if (isNaN(n) || n <= 0) {
      console.log("❌ Please enter a valid positive number.");
    } else {
      let a = 0;
      let b = 1;

      console.log("📘 Fibonacci Sequence:");

      for (let i = 0; i < n; i++) {
        console.log(a);
        let next = a + b;
        a = b;
        b = next;
      }
    }

    rl.close(); 
    
  });
});

