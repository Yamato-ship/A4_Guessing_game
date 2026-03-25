function startGame()
{
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    let maxAttempts = 3;
    for(let attempts = 1; attempts <= maxAttempts; attempts++) {
        const userGuess = parseInt(prompt("Guess a number between 1 and 10: "));
        if (userGuess === randomNumber) {
            alert(`Congratulations! You've guessed the number! The number was ${randomNumber}.`);
            return;
        } else if (userGuess < randomNumber) {
            alert("Too low! Try again.");
        } else {
            alert("Too high! Try again.");
        }
    }
    alert(`Game over! The number was ${randomNumber}.`);
}