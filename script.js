// Computer  chooses option
// User chooses option
// Compare options
// Update score
// Show final winner

const choices = ["rock", "paper", "scissors"]

function getComputerChoice() {
    let randomIndex = Math.floor(Math.random() * 3)
    return choices[randomIndex]
}

let playerScore = 0;
let computerScore = 0;

function playRound(computerChoice, playerChoice) {

    
        if (!choices.includes(playerChoice)) {
            console.log("Your choice is invalid. Please try again")
            return;
        }

    if (computerChoice === playerChoice) {       
        console.log(`Computer chose: ${computerChoice}, You Chose: ${playerChoice}`)
        console.log("That's a tie")
    } else if ((computerChoice === "paper" && playerChoice === "scissors") ||
    (computerChoice === "scissors" && playerChoice === "rock") ||
    (computerChoice === "rock" && playerChoice === "paper")) {
        playerScore++
        console.log(`Computer chose: ${computerChoice}, You Chose: ${playerChoice}`)
        console.log("You win")
    }  else{
        computerScore++
        console.log(`Computer chose: ${computerChoice}, You Chose: ${playerChoice}`)
        console.log("You lose")
    }

}

function playGame() {
    

    for (let i = 0; i < 5; i++) {
        let computerChoice = getComputerChoice()
        playerChoice = prompt("Pick from rock, paper or scissors").toLowerCase().trim()
        if (!playerChoice) {
            console.log("You didn't make a choice. Please try again")
            i--;
            continue;
        }
        if (!choices.includes(playerChoice)) {
            console.log("Invalid choice, try again");
            i--;
            continue;
        }
        playRound(computerChoice, playerChoice)
    }
    if (playerScore > computerScore) {
            console.log(`You scored: ${playerScore} \n Computer scored: ${computerScore}`)
        } else if (computerScore === playerScore) {
            console.log("You tied with the computer")
            console.log(`You scored: ${playerScore} , Computer scored: ${computerScore}`)
        } else {
            console.log("You lose. Better luck next time")
            console.log(`You scored: ${playerScore} , Computer scored: ${computerScore}`) 
        }
}

playGame()