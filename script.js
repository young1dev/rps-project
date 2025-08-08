//Player clicks a choice button → playRound()
//runs → result & scores update in DOM.
//When someone reaches 5 
//points → disable choice buttons → show 
// restart option.

// === Buttons ===
const choiceButtons = document.querySelectorAll(".choice"); // All Rock/Paper/Scissors buttons
const restartButtonOverlay = document.getElementById("restart-overlay");   // Restart button

// === Scoreboard ===
const playerScoreDisplay = document.getElementById("player-score");   // Player score text
const computerScoreDisplay = document.getElementById("computer-score"); // Computer score text

// === Results ===
const roundResultDisplay = document.getElementById("round-result"); // Round message
const finalResultDisplay = document.getElementById("final-result"); // Final winner message

let playerScore = 0;
let computerScore = 0;



const choices = ["rock", "paper", "scissors"]

choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice; // Get player's choice from button data attribute
        const computerChoice = getComputerChoice(); // Get computer's choice
        playRound(computerChoice, playerChoice); // Play a round with both choices
    });
});

restartButtonOverlay.addEventListener("click", () => {
    playerScore = 0; // Reset player score
    computerScore = 0; // Reset computer score
    playerScoreDisplay.textContent = playerScore; // Update player score display
    computerScoreDisplay.textContent = computerScore; // Update computer score display
    roundResultDisplay.textContent = ""; // Clear round result display
    document.getElementById("game-over").style.display = "none"; // Hide restart overlay
    choiceButtons.forEach(button => button.disabled = false); // Enable choice buttons
})


function getComputerChoice() {
    let randomIndex = Math.floor(Math.random() * 3)
    return choices[randomIndex]
}

function playRound(computerChoice, playerChoice) {

    if (computerChoice === playerChoice) {       
        roundResultDisplay.textContent = `Tie! (Computer: ${computerChoice})`
        
        roundResultDisplay.classList.remove("show");
        void roundResultDisplay.offsetWidth; // Forces reflow so animation restarts
        roundResultDisplay.classList.add("show");

    } else if ((computerChoice === "paper" && playerChoice === "scissors") ||
    (computerChoice === "scissors" && playerChoice === "rock") ||
    (computerChoice === "rock" && playerChoice === "paper")) {
        playerScoreDisplay.textContent = ++playerScore;
        roundResultDisplay.textContent = `You won! (Computer: ${computerChoice})`
    
        roundResultDisplay.classList.remove("show");
        void roundResultDisplay.offsetWidth; // Forces reflow so animation restarts
        roundResultDisplay.classList.add("show");

    }  else{
        computerScoreDisplay.textContent = ++computerScore;
        roundResultDisplay.textContent = `You lost! (Computer: ${computerChoice})`
        
        roundResultDisplay.classList.remove("show");
        void roundResultDisplay.offsetWidth; // Forces reflow so animation restarts
        roundResultDisplay.classList.add("show");

    }

    if (playerScore >= 5) {
    gameOver("You won the game! Click restart to play again");
    choiceButtons.forEach(button => button.disabled = true); // Disable choice buttons
    return;
    }
    if (computerScore >= 5) {
    gameOver("You lost the game! Click restart to play again");
    choiceButtons.forEach(button => button.disabled = true); // Disable choice buttons
    return;
    }

}

function gameOver(message) {
    document.getElementById("final-result-overlay").textContent = message;
    document.getElementById("game-over").style.display = "flex"
}
