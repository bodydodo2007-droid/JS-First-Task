// first function declaration :

function sayHello(name) {
    return "Hello " + name;
}

console.log(sayHello("Abdelrahman"));

// 2: Function Expression :

const sayHello = function(name) {
    return "Hello " + name;
};

console.log(sayHello("Abdelrahman"));

// 3: Arrow Function :

const sayHello = (name) => {
    return "Hello " + name;
};

console.log(sayHello("Abdelrahman"));

// Default Parameters :

function welcome(name = "Guest") {
    return "Welcome " + name;
}

console.log(welcome("Ahmed"));
console.log(welcome());


// 1. circle area

// Function Declaration
function circleAreaDeclaration(radius) {
    return Math.PI * radius * radius;
}

// Function Expression
const circleAreaExpression = function(radius) {
    return Math.PI * radius * radius;
};

// Arrow Function
const circleAreaArrow = (radius) => {
    return Math.PI * radius * radius;
};


// 2. Currency Converter

// Function Declaration
function convertDeclaration(dollars, rate = 50) {
    return dollars * rate;
}

// Function Expression
const convertExpression = function(dollars, rate = 50) {
    return dollars * rate;
};

// Arrow Function
const convertArrow = (dollars, rate = 50) => {
    return dollars * rate;
};


// 3. Weekly Expenses

// Function Declaration
function expensesDeclaration(expenses) {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i];
    }

    return total;
}

// Function Expression
const expensesExpression = function(expenses) {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i];
    }

    return total;
};

// Arrow Function
const expensesArrow = (expenses) => {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i];
    }

    return total;
};




