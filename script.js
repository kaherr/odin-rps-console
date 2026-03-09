// --- Selecting elements ---

const roundNumber = document.querySelector(".round-number");
const playerImageContainer = document.querySelector(".player-img-container");
const botImageContainer = document.querySelector(".bot-img-container");
const playerBtnContainer = document.querySelector(".player-btn-container");
const rockBtn = document.querySelector(".rock-btn");
const paperBtn = document.querySelector(".paper-btn");
const scissorsBtn = document.querySelector(".scissors-btn");
const playerScoreValue = document.querySelector(".player-score-value");
const botScoreValue = document.querySelector(".bot-score-value");
const gameOverMessage = document.querySelector(".game-over-message");
const gameOverText = document.querySelector(".game-over-text");
const resetButton = document.querySelector(".reset-button");

// --- Functions ---

// 1. Function to get the computer Choice

function getComputerChoice() {
  const generatedNumber = Math.floor(Math.random() * 3 + 1);

  let computerChoice;

  if (generatedNumber === 1) {
    computerChoice = "rock";
  } else if (generatedNumber === 2) {
    computerChoice = "paper";
  } else if (generatedNumber === 3) {
    computerChoice = "scissors";
  }
  return computerChoice;
}

// 2. Function to play a round

function playRound(humanChoice, computerChoice) {
  let roundWinner;
  if (humanChoice === "rock") {
    if (computerChoice === "scissors") {
      console.log("Human wins! Rock beats Scissors.");
      roundWinner = "human";
    } else if (computerChoice === "paper") {
      console.log("Computer wins! Paper beats Rock.");
      roundWinner = "computer";
    } else if (computerChoice === "rock") {
      console.log("It's a tie!");
      roundWinner = "tie";
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "scissors") {
      console.log("Computer wins! Scissors beats Paper.");
      roundWinner = "computer";
    } else if (computerChoice === "rock") {
      console.log("Human wins! Paper beats Rock.");
      roundWinner = "human";
    } else if (computerChoice === "paper") {
      console.log("It's a tie!");
      roundWinner = "tie";
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
      console.log("Computer wins! Rock beats Scissors.");
      roundWinner = "computer";
    } else if (computerChoice === "paper") {
      console.log("Human wins! Scissors beats Paper.");
      roundWinner = "human";
    } else if (computerChoice === "scissors") {
      console.log("It's a tie!");
      roundWinner = "tie";
    }
  }
  return roundWinner;
}

// 3. Function to display the bot image

function displayBotImage() {
  const botChoice = getComputerChoice();
  if (botChoice === "rock") {
    botImageContainer.innerHTML = `<img src="./images/rock.png" alt="image of a rock" />`;
  } else if (botChoice === "paper") {
    botImageContainer.innerHTML = `<img src="./images/paper.png" alt="image of a rock" />`;
  } else if (botChoice === "scissors") {
    botImageContainer.innerHTML = `<img src="./images/scissors.png" alt="image of a rock" />`;
  }
  return botChoice;
}

// --- Game play ---

let humanChoice;
let humanScore = 0;
let computerScore = 0;
let roundNum = 0;

let winner;
rockBtn.addEventListener("click", function () {
  playerImageContainer.innerHTML = `<img src="./images/rock.png" alt="image of a rock" />`;
  displayBotImage();
  humanChoice = "rock";
  const computerChoice = displayBotImage();
  winner = playRound(humanChoice, computerChoice);
  if (winner === "human") {
    humanScore += 1;
  } else if (winner === "computer") {
    computerScore += 1;
  } else if (winner === "tie") {
    humanScore = humanScore;
    computerScore = computerScore;
  }

  roundNum += 1;
  playerScoreValue.textContent = humanScore;
  botScoreValue.textContent = computerScore;
  roundNumber.textContent = roundNum;

  if (humanScore === 5 || computerScore === 5) {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
    if (humanScore === 5) {
      gameOverText.textContent =
        "Game Over! Player Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    } else if (computerScore === 5) {
      gameOverText.textContent =
        "Game Over! Computer Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    }
  }
});

paperBtn.addEventListener("click", function () {
  playerImageContainer.innerHTML = `<img src="./images/paper.png" alt="image of paper" />`;
  displayBotImage();
  humanChoice = "paper";
  const computerChoice = displayBotImage();
  winner = playRound(humanChoice, computerChoice);
  if (winner === "human") {
    humanScore += 1;
  } else if (winner === "computer") {
    computerScore += 1;
  } else if (winner === "tie") {
    humanScore = humanScore;
    computerScore = computerScore;
  }

  roundNum += 1;
  playerScoreValue.textContent = humanScore;
  botScoreValue.textContent = computerScore;
  roundNumber.textContent = roundNum;

  if (humanScore === 5 || computerScore === 5) {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
    if (humanScore === 5) {
      gameOverText.textContent =
        "Game Over! Player Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    } else if (computerScore === 5) {
      gameOverText.textContent =
        "Game Over! Computer Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    }
  }
});

scissorsBtn.addEventListener("click", function () {
  playerImageContainer.innerHTML = `<img src="./images/scissors.png" alt="image of paper" />`;
  displayBotImage();
  humanChoice = "scissors";
  const computerChoice = displayBotImage();
  winner = playRound(humanChoice, computerChoice);
  if (winner === "human") {
    humanScore += 1;
  } else if (winner === "computer") {
    computerScore += 1;
  } else if (winner === "tie") {
    humanScore = humanScore;
    computerScore = computerScore;
  }

  roundNum += 1;
  playerScoreValue.textContent = humanScore;
  botScoreValue.textContent = computerScore;
  roundNumber.textContent = roundNum;

  if (humanScore === 5 || computerScore === 5) {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
    if (humanScore === 5) {
      gameOverText.textContent =
        "Game Over! Player Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    } else if (computerScore === 5) {
      gameOverText.textContent =
        "Game Over! Computer Wins! Please reload the browser window to play again.";
      gameOverMessage.style.display = "block";
    }
  }
});
