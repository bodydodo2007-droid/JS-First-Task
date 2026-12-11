
/*
========================================
 JavaScript Fundamentals - Quick Reference
========================================
*/



// 1. VARIABLES 


// var: 
var name = "Ahmed";
name = "Ali";

// let: 
let age = 19;
age = 20;

// const: 
const country = "Egypt";


// 2. DATA TYPES 


// String: 
let userName = "Abdelrahman";

// Number: 
let price = 100;
let height = 175.5;

// Boolean: true or false
let isStudent = true;

// Undefined:
let address;

// Null: 
let phone = null;

// Array: 
let numbers = [10, 20, 30];

// Object:  
let student = {
    name: "Ahmed",
    age: 19
};



// 3. TYPE CONVERSION 


let numberString = "50";

let convertedNumber = Number(numberString);
let convertedString = String(100);
let convertedBoolean = Boolean(1);

console.log(convertedNumber);
console.log(convertedString);
console.log(convertedBoolean);



// 4. OPERATORS 



let result = 10 + 5;
let remainder = 10 % 3;

// Assignment Operators
let score = 10;
score += 5;
score -= 2;
score *= 2;
score /= 2;

// Comparison Operators


// 5. == VS ===


// == compares after possible type conversion
console.log(5 == "5");   // true

// === compares value AND type
console.log(5 === "5");  // false

// Best Practice: Prefer ===


// 6. CONDITIONS 


// if
let grade = 85;

if (grade >= 50) {
    console.log("Pass");
}

// if / else
if (grade >= 50) {
    console.log("Passed");
} else {
    console.log("Failed");
}

// if / else if / else
if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B");
} else if (grade >= 70) {
    console.log("C");
} else {
    console.log("F");
}

// switch
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid Day");
}


// 7. TRUTHY & FALSY

let username = "";

if (username) {
    console.log("Welcome");
} else {
    console.log("Please enter your name");
}


// 8. LOOPS 


// FOR LOOP
// Used when the number of repetitions is known

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// WHILE LOOP
// Checks condition before execution

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

// DO WHILE LOOP

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);


// 9. LOOP CONTROL

// break: 
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}

// continue: 
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}


// 10. IMPORTANT LOOP EXAMPLES


let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum:", sum);

// FizzBuzz
for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }

}
