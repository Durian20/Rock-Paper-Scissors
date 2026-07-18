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


function playRound(humanChoice, computerChoice)
{

    if (humanChoice == "rock" && computerChoice == "paper" ||
        humanChoice == "paper" && computerChoice == "scissors" ||
        humanChoice == "scissors" && computerChoice == "rock")
        {
            let textnode = document.createTextNode("You lose this round! The computer chose " + computerChoice + "!");
            results.appendChild(textnode);
            results.appendChild(document.createElement("br"));
            console.log("You lose this round! The computer chose " + computerChoice + "!")
            computerScore++

            textnode = document.createTextNode("You: " + humanScore + " Computer: " + computerScore);
            results.appendChild(textnode);
            results.appendChild(document.createElement("br"))
            console.log("You: " + humanScore + " Computer: " + computerScore)
            if (computerScore == 5)
            {
                textnode = document.createTextNode("You lose!");
                results.appendChild(textnode);
                results.appendChild(document.createElement("br"))
                console.log("You lose!")
                 while (textnode.previousSibling)
                    {
                        textnode.previousSibling.remove();
                    }
            }
        }

    else if (humanChoice == "paper" && computerChoice == "rock" ||
            humanChoice == "scissors" && computerChoice == "paper" ||
            humanChoice == "rock" && computerChoice == "scissors")
            {
                textnode = document.createTextNode("You win this round! The computer chose " + computerChoice + "!");
                results.appendChild(textnode);
                results.appendChild(document.createElement("br"));
                console.log("You win this round! The computer chose " + computerChoice + "!")
                humanScore++

                textnode = document.createTextNode("You: " + humanScore + " Computer: " + computerScore);
                results.appendChild(textnode);
                results.appendChild(document.createElement("br"));
                console.log("You: " + humanScore + " Computer: " + computerScore)
                if (humanScore == 5) 
                {
                    textnode = document.createTextNode("You win!");
                    results.appendChild(textnode);
                    results.appendChild(document.createElement("br"));
                    console.log("You win!")
                    while (textnode.previousSibling)
                    {
                        textnode.previousSibling.remove();
                    }
                }
            }
    else {
        textnode = document.createTextNode("It's a tie! You both chose " + humanChoice + "!");
        results.appendChild(textnode);
        results.appendChild(document.createElement("br"))
        console.log("It's a tie! You both chose " + humanChoice + "!")
    }
}

// Store results here instead of the console log
const results = document.createElement("div");

// appends this new div to the body
document.body.appendChild(results);

// creating the buttons
// once we click a button, make it so that the humanChoice parameter is now the text of one of the buttons
const body = document.querySelector("body");

const rock = document.createElement("button");
rock.textContent = "Rock";
body.appendChild(rock);
rock.addEventListener("click", () => {
    if (humanScore == 5 || computerScore == 5)
    {
        humanScore = 0;
        computerScore = 0;
    } 
    let humanChoice = "rock";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

const paper = document.createElement("button");
paper.textContent = "Paper";
body.appendChild(paper)
paper.addEventListener("click", () => {
    if (humanScore == 5 || computerScore == 5)
    {
        humanScore = 0;
        computerScore = 0;
    }
    let humanChoice = "paper";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

const scissors = document.createElement("button");
scissors.textContent = "Scissors";
body.appendChild(scissors)
scissors.addEventListener("click", () => {
    if (humanScore == 5 || computerScore == 5)
    {
        humanScore = 0;
        computerScore = 0;
    }
    let humanChoice = "scissors";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});




