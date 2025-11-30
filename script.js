// Generate a random number between 1 and 3.
// Assign each randomly generated number to rock, paper or scissors, respectively.
// Return the choice as a string.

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

// Prompt the user to input a choice and return it.

function getHumanChoice() {
  let userChoice = prompt(
    "Please enter your choice ('rock', 'paper', or 'scissors'): "
  );
  userChoice = userChoice.toLowerCase();
  return userChoice;
}

// Initialize the score variables for the human and the computer.

let humanScore = 0;
let computerScore = 0;

// Create a funcion to play a single round.
//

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

  if (roundWinner === "human") {
    humanScore += 1;
  } else if (roundWinner === "computer") {
    computerScore += 1;
  } else if (roundWinner === "tie") {
    humanScore = humanScore;
    computerScore = computerScore;
  }

  console.log("Human: " + humanScore);
  console.log("Computer: " + computerScore);
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(`You chose: ${humanSelection}`);
console.log(`Computer chose: ${computerSelection}`);

playRound(humanSelection, computerSelection);
