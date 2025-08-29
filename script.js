let questions = [
    {
        "Question": "Where is the head office of Code Quotient?",
        "Answer": "Mohali"
    },
    {
        "Question": "What is the Capital of Himachal Pradesh?",
        "Answer": "Shimla"
    },
    {
        "Question": "What is the largest animal on Earth?",
        "Answer": "Blue Whale"
    }
];

let currentQuestion = {};
let answerDisplay = [];
let lives = 6;
let gameEnded = false;

const questionText = document.getElementById('question-text');
const answerDisplayElement = document.getElementById('answer-display');
const keyboardElement = document.getElementById('keyboard');
const lifeCounter = document.getElementById('life-counter');
const gameMessage = document.getElementById('game-message');
const resetButton = document.getElementById('reset-button');

function startGame() {
    gameEnded = false;
    gameMessage.innerText = '';
    lives = 6;
    lifeCounter.innerText = `Lives: ${lives}`;
    
    // Pick a random question from the static list
    currentQuestion = questions[Math.floor(Math.random() * questions.length)];
    questionText.innerText = currentQuestion.Question;
    
    // Display underscores for the answer, handling spaces
    answerDisplay = Array(currentQuestion.Answer.length).fill('_');
    
    // Handle spaces in the answer
    for (let i = 0; i < currentQuestion.Answer.length; i++) {
        if (currentQuestion.Answer[i] === ' ') {
            answerDisplay[i] = ' ';
        }
    }
    
    renderAnswer();
    generateKeyboard();
    enableAllKeys(); // Make sure all keys are enabled for a new game
}

function renderAnswer() {
    answerDisplayElement.innerHTML = answerDisplay.map(letter => `<div class="letter-space">${letter}</div>`).join('');
}

function generateKeyboard() {
    keyboardElement.innerHTML = '';
    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const button = document.createElement('button');
        button.innerText = letter;
        button.className = 'key';
        button.addEventListener('click', () => handleGuess(letter, button));
        keyboardElement.appendChild(button);
    }
}

function handleGuess(guess, button) {
    if (gameEnded) return;

    let foundLetter = false;
    let newAnswerDisplay = [...answerDisplay];

    for (let i = 0; i < currentQuestion.Answer.length; i++) {
        if (currentQuestion.Answer[i].toUpperCase() === guess) {
            newAnswerDisplay[i] = currentQuestion.Answer[i];
            foundLetter = true;
        }
    }
    
    answerDisplay = newAnswerDisplay;
    renderAnswer();

    button.disabled = true;

    if (!foundLetter) {
        lives--;
        lifeCounter.innerText = `Lives: ${lives}`;
    }

    checkGameState();
}

function checkGameState() {
    if (lives <= 0) {
        gameMessage.innerText = `Game Over! The answer was: ${currentQuestion.Answer}`;
        gameMessage.style.color = 'red';
        gameEnded = true;
        disableAllKeys();
    } else if (!answerDisplay.includes('_')) {
        gameMessage.innerText = 'You have won!';
        gameMessage.style.color = 'green';
        gameEnded = true;
        disableAllKeys();
    }
}

function disableAllKeys() {
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => key.disabled = true);
}

function enableAllKeys() {
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => key.disabled = false);
}

// Attach the reset button functionality
resetButton.addEventListener('click', startGame);

// Start the game for the first time
startGame();