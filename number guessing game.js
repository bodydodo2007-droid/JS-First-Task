
let secretNumber = Math.floor(Math.random() * 100) + 1;

let guess;
let attempts = 0;

while (guess !== secretNumber) {

    guess = Number(prompt("Guess a number between 1 and 100:"));

    attempts++;

    if (guess > secretNumber) {
        alert("Too High! Try a smaller number.");
    }
    else if (guess < secretNumber) {
        alert("Too Low! Try a bigger number.");
    }
    else {
        alert("Congratulations! You guessed the correct number.");
        alert("Number of attempts: " + attempts);
    }

}
