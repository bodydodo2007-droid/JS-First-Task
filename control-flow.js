//if condition
console.log("===== Grade Calculator =====");

const grade = 85;

if (grade >= 90 && grade <= 100) {
    console.log("Grade: A");
} else if (grade >= 80) {
    console.log("Grade: B");
} else if (grade >= 70) {
    console.log("Grade: C");
} else if (grade >= 50) {
    console.log("Grade: D");
} else if (grade >= 0) {
    console.log("Grade: F");
} else {
    console.log("Invalid Grade");
}


console.log("===== Leap Year Checker =====");

const year = 2024;

if (year % 400 === 0) {
    console.log("Leap Year");
} else if (year % 100 === 0) {
    console.log("Not a Leap Year");
} else if (year % 4 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}


console.log("===== Days of the Week =====");

const day = 3;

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
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}
//examples of loops
//for
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
//while
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
//do while
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);
//important orders in loops
// 1: break
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}
// 2: continue
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}
