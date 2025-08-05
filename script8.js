
let numbers = [3, 7, 1, 12, 8, 5, 20];

console.log("Original array:", numbers);

console.log("\n1. forEach() - Printing each number:");
numbers.forEach(function(num) {
    console.log(num);
});


let squaredNumbers = numbers.map(function(num) {
    return num * num;
});
console.log("\n2. map() - Squared numbers:", squaredNumbers);


let oddNumbers = numbers.filter(function(num) {
    return num % 2 !== 0;
});
console.log("\n3. filter() - Odd numbers:", oddNumbers);


let sum = numbers.reduce(function(acc, num) {
    return acc + num;
}, 0);
console.log("\n4. reduce() - Sum of numbers:", sum);


let greaterThanTen = numbers.find(function(num) {
    return num > 10;
});
console.log("\n5. find() - First number greater than 10:", greaterThanTen);


let firstEvenIndex = numbers.findIndex(function(num) {
    return num % 2 === 0;
});
console.log("\n6. findIndex() - Index of first even number:", firstEvenIndex);


let hasNumber = numbers.includes(5);  

let subArray = numbers.slice(0, 3);
console.log("\n8. slice() - First three elements:", subArray);


let removed = numbers.splice(numbers.length - 1, 1, 99);  
console.log("\n9. splice() - After removing last and adding 99:");
console.log("Modified array:", numbers);
console.log("Removed number:", removed);


let sortedNumbers = [...numbers]; 
sortedNumbers.sort(function(a, b) {
    return a - b;
});
console.log("\n10. sort() - Sorted numbers:", sortedNumbers);

let joinedString = numbers.join(", ");
console.log("\n11. join() - Numbers as a string:", joinedString);
