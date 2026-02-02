// Create an array of strings
const fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log(fruits); // Output: ["Apple", "Banana", "Orange", "Mango"]

// Access elements using index
console.log(fruits[0]); // Output: Apple (first element)
console.log(fruits[2]); // Output: Orange (third element)

// Access the last element
console.log(fruits[fruits.length - 1]); // Output: Mango

let dailyActivities = ["eat", "sleep"];

dailyActivities.push("exercise"); // Adds to the end
console.log(dailyActivities);

dailyActivities.pop(); // Removes from the end
console.log(dailyActivities);

dailyActivities.unshift("work"); // Adds to the beginning
console.log(dailyActivities);

dailyActivities.shift(); // Removes from the beginning
console.log(dailyActivities);

dailyActivities.splice(1, 0, "code"); // Adds "code" at index 1
console.log(dailyActivities);

dailyActivities.splice(1, 1); // Removes 1 element starting at index 1
console.log(dailyActivities);

const numbers = [1, 2, 3, 4, 5];

// Using a for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Using forEach
numbers.forEach(function(number) {
    console.log(number);
});

// Using map to create a new array of squares
const squares = numbers.map(function(number) {
    return number * number;
});
console.log(squares);

const ages = [17, 18, 15, 19, 14];

// Filter for ages 18 and older
const adults = ages.filter(function(age) {
    return age >= 18;
});
console.log(adults);

// Check if a specific value exists
const hasFifteen = ages.includes(15);
console.log(hasFifteen);
