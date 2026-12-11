
// ==========================================
// Task 1: Multiplication Table
// ==========================================

let number = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}


// ==========================================
// Task 2: Sum Numbers from 1 to 100
// ==========================================

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum from 1 to 100 =", sum);


// ==========================================
// Task 3: FizzBuzz (1 to 100)
// ==========================================

for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }

}
