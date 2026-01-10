function playRound(humanChoice, computerChoice) {
    const results = document.querySelector('#results');
    const humanChoiceRock = document.createElement('div');
    const humanChoicePaper = document.createElement('div');
    const humanChoiceScissors = document.createElement('div');
    const computerChoiceRock = document.createElement('div');
    const computerChoicePaper = document.createElement('div');
    const computerChoiceScissors = document.createElement('div');

    if (humanChoice.toLowerCase() == 'rock') {
        console.log('You chose rock');
        humanChoiceRock.textContent = 'You chose rock';
        results.appendChild(humanChoiceRock);
    }

    if (humanChoice.toLowerCase() == 'paper') {
        console.log('You chose paper');
        humanChoicePaper.textContent = 'You chose paper';
        results.appendChild(humanChoicePaper);
    }

    if (humanChoice.toLowerCase() == 'scissors') {
        console.log('You chose scissors');
        humanChoiceScissors.textContent = 'You chose scissors';
        results.appendChild(humanChoiceScissors);
    }

    if (computerChoice == 'rock') {
        console.log('Computer chose rock');
        computerChoiceRock.textContent = 'Computer chose rock';
        results.appendChild(computerChoiceRock);
    }

    if (computerChoice == 'paper') {
        console.log('Computer chose paper');
        computerChoicePaper.textContent = 'Computer chose paper';
        results.appendChild(computerChoicePaper);
    }

    if (computerChoice == 'scissors') {
        console.log('Computer chose scissors');
        computerChoiceScissors.textContent = 'Computer chose scissors';
        results.appendChild(computerChoiceScissors);
    }
}

const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector('#paper');
const scissorsButton = document.querySelector('#scissors');

rockButton.addEventListener('click', function(event) {
    event.preventDefault();
    // console.log('rock button was clicked');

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
    // console.log('paper button was clicked');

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
    // console.log('scissors button clicked');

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