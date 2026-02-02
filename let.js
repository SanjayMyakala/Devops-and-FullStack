// 1. Declaration without assignment (value is 'undefined')
let playerName;
console.log(playerName); // Output: undefined

// 2. Declaration and assignment
let score = 0;
console.log(score); // Output: 0

// 3. Reassigning the value (possible with 'let')
score = 100;
console.log(score); // Output: 100

// 4. Multiple variables in one statement
let x = 5, y = 10, message = "Hello";
console.log(x, y, message); // Output: 5 10 Hello

// 1. Declaration and assignment (mandatory)
const pi = 3.14159;
console.log(pi); // Output: 3.14159

// Attempting to reassign will cause an error
// pi = 3.14; // Uncaught TypeError: Assignment to constant variable.

// 2. 'const' with objects/arrays (the reference is constant, but properties can be changed)
const person = { name: 'Steve' };
person.name = 'Bill';
console.log(person.name); // Output: Bill (This is allowed)

// 1. Declaration and assignment
var greeting = "Hi there";
console.log(greeting); // Output: Hi there

// 2. Redeclaration (possible with 'var', unlike 'let' and 'const')
var greeting = "Hello world";
console.log(greeting); // Output: Hello world
