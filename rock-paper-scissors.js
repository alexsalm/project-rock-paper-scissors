function playRound(humanChoice, computerChoice) {
    const results = document.querySelector('#results');
    const humanChoiceRock = document.createElement('div');
    const humanChoicePaper = document.createElement('div');
    const humanChoiceScissors = document.createElement('div');
    const computerChoiceRock = document.createElement('div');
    const computerChoicePaper = document.createElement('div');
    const computerChoiceScissors = document.createElement('div');
    let humanScore = 0;
    let computerScore = 0;
    let humanScoreOutput = document.createElement('div');
    let computerScoreOutput = document.createElement('div');

    if (humanChoice.toLowerCase() == 'rock') {
        humanChoiceRock.textContent = 'You chose rock';
        results.appendChild(humanChoiceRock);
    }

    if (humanChoice.toLowerCase() == 'paper') {
        humanChoicePaper.textContent = 'You chose paper';
        results.appendChild(humanChoicePaper);
    }

    if (humanChoice.toLowerCase() == 'scissors') {
        humanChoiceScissors.textContent = 'You chose scissors';
        results.appendChild(humanChoiceScissors);
    }

    if (computerChoice == 'rock') {
        computerChoiceRock.textContent = 'Computer chose rock';
        results.appendChild(computerChoiceRock);
    }

    if (computerChoice == 'paper') {
        computerChoicePaper.textContent = 'Computer chose paper';
        results.appendChild(computerChoicePaper);
    }

    if (computerChoice == 'scissors') {
        computerChoiceScissors.textContent = 'Computer chose scissors';
        results.appendChild(computerChoiceScissors);
    }

    if (humanChoice.toLowerCase() == 'rock' && computerChoice == 'rock') {
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'rock' && computerChoice == 'paper') {
        computerScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'rock' && computerChoice == 'scissors') {
        humanScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'paper' && computerChoice == 'rock') {
        humanScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }
    
    if (humanChoice.toLowerCase() == 'paper' && computerChoice == 'paper') {
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'paper' && computerChoice == 'scissors') {
        computerScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'scissors' && computerChoice == 'rock') {
        computerScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'scissors' && computerChoice == 'paper') {
        humanScore++;
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }

    if (humanChoice.toLowerCase() == 'scissors' && computerChoice == 'scissors') {
        humanScoreOutput.textContent = `Human score is ${humanScore}`;
        computerScoreOutput.textContent = `Computer score is ${computerScore}`;
        results.appendChild(humanScoreOutput);
        results.appendChild(computerScoreOutput);
    }
};

const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector('#paper');
const scissorsButton = document.querySelector('#scissors');

rockButton.addEventListener('click', function(event) {
    event.preventDefault();

     function getComputerChoice() {
        let choice = (Math.floor((Math.random() * 3)));

        if (choice == 0) {
            return 'rock';
        } else if (choice == 1) {
            return 'paper';
        } else {
            return 'scissors';
        }
    }
    let computerMove = getComputerChoice();
    playRound('rock', computerMove);
});

paperButton.addEventListener('click', function(event) {
    event.preventDefault();

      function getComputerChoice() {
        let choice = (Math.floor((Math.random() * 3)));

        if (choice == 0) {
            return 'rock';
        } else if (choice == 1) {
            return 'paper';
        } else {
            return 'scissors';
        }
    }
    let computerMove = getComputerChoice();
    playRound('paper', computerMove);
});

scissorsButton.addEventListener('click', function(event) {
    event.preventDefault();

      function getComputerChoice() {
        let choice = (Math.floor((Math.random() * 3)));

        if (choice == 0) {
            return 'rock';
        } else if (choice == 1) {
            return 'paper';
        } else {
            return 'scissors';
        }
    }
    let computerMove = getComputerChoice();
    playRound('scissors', computerMove);
});