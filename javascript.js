let humanScore = 0
let computerScore = 0

function getComputerChoice()
{
    let options = 3
    let choice = Math.floor(Math.random() * options)

    if (choice == 0)
    {
        return "rock"
    }
    else if (choice == 1)
    {
        return "paper"
    }
    else
    {
        return "scissors"
    }

}

function getHumanChoice()
{
    let choice = prompt("What do you pick? ")
    return choice
}


function playRound(humanChoice, computerChoice)
{
    let lower_choice = humanChoice.toLowerCase()

    if (humanChoice == "rock" && computerChoice == "paper" ||
        humanChoice == "paper" && computerChoice == "scissors" ||
        humanChoice == "scissors" && computerChoice == "rock")
        {
            console.log("You lose this round! The computer chose " + computerChoice + "!")
            computerScore++
            console.log("You: " + humanScore + " Computer: " + computerScore)
        }

    else if (humanChoice == "paper" && computerChoice == "rock" ||
            humanChoice == "scissors" && computerChoice == "paper" ||
            humanChoice == "rock" && computerChoice == "scissors")
            {
                console.log("You win this round! The computer chose " + computerChoice + "!")
                humanScore++
                console.log("You: " + humanScore + " Computer: " + computerScore)
            }
    else {
        console.log("It's a tie! You both chose " + humanChoice + "!")
    }
}

function playGame()
{
    for (let i = 1; i < 6; i++)
    {
        const computerSelection = getComputerChoice()
        const humanSelection = getHumanChoice()
        playRound(humanSelection, computerSelection)
    }

    if (humanScore > computerScore)
    {
        console.log("Congratulations!, You win!")
    }

    else if (humanScore < computerScore)
    {
        console.log("You lost! Better luck next time!")
    }

    else {
        console.log("It looks like it's a tie!")
    }
}

console.log(playGame())