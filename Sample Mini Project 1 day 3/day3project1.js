let secretNumber = Math.floor(Math.random() * 10) + 1; 
let guess = parseInt(prompt("Guess a number between 1 and 10:")); 
if (guess === secretNumber) { 
console.log("You guessed it right!"); 
} else { 
console.log("Wrong guess. Try again!"); 
}

