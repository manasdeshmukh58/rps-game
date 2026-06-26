const choices = ["rock", "paper", "scissors"];
const message = document.getElementById("message");
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const userScore = document.getElementById("user-score");
const computerScore = document.getElementById("computer-score");
const resetButton = document.getElementById("reset-button");
const choiceButtons = document.querySelectorAll(".choice");
let player = 0;
let computer = 0;

const winMap = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
};

function playGame(userChoice, button) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    const draw = userChoice === computerChoice;
    const win = winMap[userChoice] === computerChoice;

    choiceButtons.forEach((choice) => choice.classList.remove("active"));
    button.classList.add("active");

    playerChoiceText.textContent = userChoice;
    computerChoiceText.textContent = computerChoice;

    if (draw) {
        message.textContent = "It is a draw.";
    } else if (win) {
        player += 1;
        message.textContent = "You win this round.";
    } else {
        computer += 1;
        message.textContent = "Computer wins this round.";
    }

    userScore.textContent = player;
    computerScore.textContent = computer;
}

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => playGame(button.dataset.choice, button));
});

resetButton.addEventListener("click", resetGame);

function resetGame() {
    player = 0;
    computer = 0;
    userScore.textContent = 0;
    computerScore.textContent = 0;
    playerChoiceText.textContent = "-";
    computerChoiceText.textContent = "-";
    message.textContent = "Choose one move to start the game.";
    choiceButtons.forEach((choice) => choice.classList.remove("active"));
}
