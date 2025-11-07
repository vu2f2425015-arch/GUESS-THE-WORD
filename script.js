let secretWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
const maxWrong = 6;

function startGame() {
  const wordInput = document.getElementById("secretWord").value.trim().toLowerCase();
  if (wordInput === "") {
    alert("Please enter a word!");
    return;
  }

  secretWord = wordInput;
  guessedLetters = [];
  wrongGuesses = 0;

  document.getElementById("setup").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");

  updateDisplay();
}

function updateDisplay() {
  let display = "";
  for (let letter of secretWord) {
    display += guessedLetters.includes(letter) ? letter + " " : "_ ";
  }

  document.getElementById("displayWord").textContent = display.trim();
  document.getElementById("wrongGuesses").textContent = wrongGuesses;

  if (!display.includes("_")) {
    document.getElementById("message").textContent = "🎉 Player 2 Wins! The word was: " + secretWord;
    document.querySelector(".restart").classList.remove("hidden");
    disableGuessInput();
  }

  if (wrongGuesses >= maxWrong) {
    document.getElementById("message").textContent = "💀 Player 1 Wins! The word was: " + secretWord;
    document.querySelector(".restart").classList.remove("hidden");
    disableGuessInput();
  }
}

function makeGuess() {
  const guessInput = document.getElementById("guessInput");
  const letter = guessInput.value.toLowerCase();
  guessInput.value = "";

  if (!letter.match(/[a-z]/) || letter.length !== 1) {
    alert("Enter a valid single letter.");
    return;
  }

  if (guessedLetters.includes(letter)) {
    alert("You already guessed that letter!");
    return;
  }

  guessedLetters.push(letter);

  if (secretWord.includes(letter)) {
    document.getElementById("message").textContent = `✅ Correct! "${letter}" is in the word.`;
  } else {
    wrongGuesses++;
    document.getElementById("message").textContent = `❌ Wrong! "${letter}" not in word.`;
  }

  updateDisplay();
}

function disableGuessInput() {
  document.getElementById("guessInput").disabled = true;
}

function restartGame() {
  document.getElementById("secretWord").value = "";
  document.getElementById("message").textContent = "";
  document.getElementById("guessInput").disabled = false;
  document.querySelector(".restart").classList.add("hidden");

  document.getElementById("setup").classList.remove("hidden");
  document.getElementById("game").classList.add("hidden");
}
