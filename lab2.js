const readline2 = require('readline');

const rl2 = readline2.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl2.question("Enter your name: ", (name) => {
  console.log("Hello " + name);
  rl2.close();
});

// Arthematic Operations
let a = 10, b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);

// file creation and write

const fs = require('fs');

fs.writeFileSync("sample.txt", "This is a Node.js file");
console.log("File created successfully");

// file read

const fs1 = require('fs');

const data = fs1.readFileSync("sample.txt", "utf-8");
console.log(data);

// asynurous file read

const fs2 = require('fs');

fs2.readFile("sample.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Error reading file");
  } else {
    console.log(data);
  }
});

// Check Even or Odd

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (num) => {
  if (num % 2 === 0)
    console.log("Even Number");
  else
    console.log("Odd Number");
  rl.close();
});

// Factorial of a number

function factorial(n) {
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

console.log("Factorial:", factorial(5));

//Simple Calculator Using Node.js

const readline1 = require('readline');

const rl1 = readline1.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl1.question("Enter two numbers: ", (input) => {
  let [a, b] = input.split(" ").map(Number);
  console.log("Add:", a + b);
  console.log("Sub:", a - b);
  console.log("Mul:", a * b);
  console.log("Div:", a / b);
  rl1.close();
});

// Display current date and time

const date = new Date();
console.log("Current Date & Time:", date.toLocaleString());

