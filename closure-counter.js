
function createCounter() {
    let count = 0;

    return Object.freeze({
        increment: function() {
            count++;
        },

        getValue: function() {
            return count;
        }
    });
}

// Create Counter
const counter = createCounter();

// Testing
console.log(counter.getValue()); // 0

counter.increment();
console.log(counter.getValue()); // 1

counter.increment();
console.log(counter.getValue()); // 2

counter.increment();
console.log(counter.getValue()); // 3

// 
function createCounter() {
    let count = 0;

    return Object.freeze({
        increment: function() {
            count++;
        },

        getValue: function() {
            return count;
        }
    });
}

// Create Counter
const counter = createCounter();

// Testing
console.log(counter.getValue()); // 0

counter.increment();
console.log(counter.getValue()); // 1

counter.increment();
console.log(counter.getValue()); // 2

counter.increment();
console.log(counter.getValue()); // 3

// 
function createCounter() {
    let count = 0;

    return Object.freeze({
        increment: function() {
            count++;
        },

        getValue: function() {
            return count;
        }
    });
}

// Create Counter
const counter = createCounter();

// Testing
console.log(counter.getValue()); // 0

counter.increment();
console.log(counter.getValue()); // 1

counter.increment();
console.log(counter.getValue()); // 2

counter.increment();
console.log(counter.getValue()); // 3

//Attempting to modify the meter from the outside:
counter.count = 100;

console.log(counter.getValue()); // 3

counter.count = 100;

console.log(counter.getValue()); // 3

counter.count = 100;

console.log(counter.getValue()); // 3
