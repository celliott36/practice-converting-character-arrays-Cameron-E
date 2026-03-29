// 1. Write the original message
const myInspiration = "Mistakes are just proof that you are trying.";

// 2. Convert to array, reverse, and join back to string
const encrypted = myInspiration.split('').reverse().join('');

// 3. Log the result
console.log("Original:", myInspiration);
console.log("Encrypted:", encrypted);
