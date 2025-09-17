const choices = document.querySelectorAll(".choice");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const roundResultEl = document.getElementById("round-result");

let playerScore = 0;
let computerScore = 0;

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const playerSelection = choice.dataset.choice;
    const computerSelection = getComputerChoice();
    playRound(playerSelection, computerSelection);
  });
});

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
}

function playRound(playerSelection, computerSelection) {
  playerChoiceEl.textContent = `You chose: ${playerSelection}`;
  computerChoiceEl.textContent = `Computer chose: ${computerSelection}`;

  if (playerSelection === computerSelection) {
    roundResultEl.textContent = "It's a tie!";
    roundResultEl.className = "";
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    playerScore++;
    updateScores("win");
    roundResultEl.textContent = "You win this round!";
    roundResultEl.className = "winner";
  } else {
    computerScore++;
    updateScores("lose");
    roundResultEl.textContent = "Computer wins this round!";
    roundResultEl.className = "loser";
  }

  checkWinner();
}

function updateScores(result) {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  if (result === "win") {
    playerScoreEl.style.transform = "scale(1.2)";
    setTimeout(() => playerScoreEl.style.transform = "scale(1)", 300);
  } else {
    computerScoreEl.style.transform = "scale(1.2)";
    setTimeout(() => computerScoreEl.style.transform = "scale(1)", 300);
  }
}

function checkWinner() {
  if (playerScore === 5 || computerScore === 5) {
    setTimeout(() => {
      if (playerScore === 5) {
        alert("🎉 You win the game!");
      } else {
        alert("😢 Computer wins the game!");
      }
      resetGame();
    }, 100);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerChoiceEl.textContent = "You chose: -";
  computerChoiceEl.textContent = "Computer chose: -";
  roundResultEl.textContent = "Make your move!";
  roundResultEl.className = "";
}