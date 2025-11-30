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
  return `The computer chose: ${computerChoice}`;
}

// Prompt the user to input a choice and return it.

function getHumanChoice() {
  let userChoice = prompt(
    "Please enter your choice ('rock', 'paper', or 'scissors'): "
  );
  userChoice = userChoice.toLowerCase();
  return `You chose: ${userChoice}`;
}

console.log(getComputerChoice());

console.log(getHumanChoice());
