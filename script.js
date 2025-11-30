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

// Create a function to play five rounds.

function playGame() {
  // Initialize the score variables for the human and the computer.
  let humanScore = 0;
  let computerScore = 0;

  // Create a funcion to play a single round.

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

  const humanSelectionRound1 = getHumanChoice();
  const computerSelectionRound1 = getComputerChoice();
  console.log("Round 1:");
  console.log(`You chose: ${humanSelectionRound1}`);
  console.log(`Computer chose: ${computerSelectionRound1}`);
  const round1 = playRound(humanSelectionRound1, computerSelectionRound1);

  const humanSelectionRound2 = getHumanChoice();
  const computerSelectionRound2 = getComputerChoice();
  console.log("Round 2:");
  console.log(`You chose: ${humanSelectionRound2}`);
  console.log(`Computer chose: ${computerSelectionRound2}`);
  const round2 = playRound(humanSelectionRound2, computerSelectionRound2);

  const humanSelectionRound3 = getHumanChoice();
  const computerSelectionRound3 = getComputerChoice();
  console.log("Round 3:");
  console.log(`You chose: ${humanSelectionRound3}`);
  console.log(`Computer chose: ${computerSelectionRound3}`);
  const round3 = playRound(humanSelectionRound3, computerSelectionRound3);

  const humanSelectionRound4 = getHumanChoice();
  const computerSelectionRound4 = getComputerChoice();
  console.log("Round 4:");
  console.log(`You chose: ${humanSelectionRound4}`);
  console.log(`Computer chose: ${computerSelectionRound4}`);
  const round4 = playRound(humanSelectionRound4, computerSelectionRound4);

  const humanSelectionRound5 = getHumanChoice();
  const computerSelectionRound5 = getComputerChoice();
  console.log("Round 5:");
  console.log(`You chose: ${humanSelectionRound5}`);
  console.log(`Computer chose: ${computerSelectionRound5}`);
  const round5 = playRound(humanSelectionRound5, computerSelectionRound5);

  let gameWinner;
  if (humanScore > computerScore) {
    gameWinner = "human";
  } else if (computerScore > humanScore) {
    gameWinner = "computer";
  } else {
    gameWinner = "neither";
  }

  return gameWinner;
}

const rpsGame = playGame();

if (rpsGame === "Neither") {
  console.log("It's a tie! Neither Player wins 😶️");
} else {
  console.log("The winner is: " + rpsGame.toUpperCase() + " 🎉️");
}
