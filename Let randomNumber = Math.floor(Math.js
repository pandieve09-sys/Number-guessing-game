Let randomNumber = Math.floor(Math.random() * 100) + 1;
Let attempts = 0;
Let gameOver = false;

Const guessInput = document.getElementById(“guessInput”);
Const guessBtn = document.getElementById(“guessBtn”);
Const restartBtn = document.getElementById(“restartBtn”);
Const message = document.getElementById(“message”);
Const attemptsText = document.getElementById(“attempts”);

guessBtn.addEventListener(“click”, checkGuess);
restartBtn.addEventListener(“click”, restartGame);

guessInput.addEventListener(“keydown”, function(event){
if(event.key === “Enter”){
checkGuess();
}
});

Function checkGuess(){

If(gameOver){
Return;
}

Let guess = parseInt(guessInput.value);

If(isNaN(guess)){
Message.textContent = “Please enter a number.”;
Return;
}

Attempts++;
attemptsText.textContent = “Guesses: “ + attempts;

if(guess === randomNumber){
message.textContent = “🎉 Correct! You guessed the number!”;
message.style.color = “green”;
gameOver = true;
}

Else if(guess < randomNumber){
Message.textContent = “Too low!”;
Message.style.color = “blue”;
}

Else{
Message.textContent = “Too high!”;
Message.style.color = “red”;
}

}

Function restartGame(){

randomNumber = Math.floor(Math.random() * 100) + 1;
attempts = 0;
gameOver = false;

guessInput.value = “”;
message.textContent = “”;
attemptsText.textContent = “Guesses: 0”;

}

