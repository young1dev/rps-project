// Computer  chooses option
// User chooses option
// Compare options
// Update score
// Show final winner

function getComputerChoice() {
    choices = ["rock", "paper", "scissors"]
    let randomIndex = Math.floor(Math.random() * 3)
    return choices[randomIndex]
}

let playerScore = 0;
let computerScore = 0;

function playRound(computerChoice, playerChoice) {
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
    

    for (i=0; i<2; i++) {
        let computerChoice = getComputerChoice()
        playerChoice = prompt("Pick from rock, paper or scissors").toLowerCase()
        playRound(computerChoice, playerChoice)
    }
    if (playerScore > computerScore) {
            console.log(`You scored: ${playerScore} \n Computer scored: ${computerScore}`)
        } else if (computerScore = playerScore) {
            console.log("You no gree for me, bruv/sis calm down")
            console.log(`You scored: ${playerScore} , Computer scored: ${computerScore}`)
        } else {
            console.log("You lose. You suck at guessing :)")
            console.log(`You scored: ${playerScore} , Computer scored: ${computerScore}`) 
        }
}

playGame()