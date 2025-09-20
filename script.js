const words = [
    "Programming", "Javascript", "Developer", "Interface", "Application",
    "Algorithm", "Database", "Framework", "Component", "function",
    "variable", "constant", "iteration", "recursion", "asynchronous",
    "responsive", "frontend", "backend", "fullstack", "deployment",
    "optimization", "security", "protocol", "architecture", "debugging",
    "refactoring", "repository", "collaboration", "management", "performance",
    "cloud", "serverless", "container", "virtualization", "networking",
    "encryption", "authentication", "authorization", "scalability", "resilience",
    "paradigm", "abstraction", "polymorphism", "encapsulation", "inheritance",
    "expression", "statement", "compiler", "interpreter", "middleware"
];

const wordDisplay = document.getElementById('word-display');
const textInput = document.getElementById('text-input');
const timeDisplay = document.getElementById('time');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('start-button');
const bubblesBackground = document.querySelector('.bubbles-background');

let currentWordIndex = 0;
let score = 0;
let time = 60;
let timerInterval;
let gameRunning = false;
let currentInput = '';

const backgroundColors = [
    'linear-gradient(135deg, #6a0572, #300040)', /* Deep Purple */
    'linear-gradient(135deg, #2a0a5e, #100020)', /* Darker Purple */
    'linear-gradient(135deg, #0a3d62, #001f3f)', /* Deep Blue */
    'linear-gradient(135deg, #341f97, #1b0c4a)', /* Indigo */
    'linear-gradient(135deg, #8c1e4f, #4d0f2b)'  /* Maroon */
];
let currentBgColorIndex = 0;

// Function to generate a random word
function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

// Function to display word with character styling
function displayWord() {
    const word = words[currentWordIndex];
    let html = '';
    currentInput.split('').forEach((char, index) => {
        const targetChar = word[index];
        const cssClass = char === targetChar ? 'correct' : 'incorrect';
        html += `<span class="${cssClass}">${targetChar}</span>`;
    });
    // Add remaining characters of the word
    html += `<span class="current-char">${word.substring(currentInput.length, currentInput.length + 1)}</span>`;
    html += `<span>${word.substring(currentInput.length + 1)}</span>`;

    wordDisplay.innerHTML = html;
}

// Function to transition to the next word
function nextWord() {
    wordDisplay.classList.add('fade-out'); // Start fade-out animation

    setTimeout(() => {
        currentWordIndex = Math.floor(Math.random() * words.length); // Get a new random word index
        currentInput = '';
        textInput.value = '';
        displayWord();
        wordDisplay.classList.remove('fade-out');
        wordDisplay.classList.add('fade-in'); // Start fade-in animation
    }, 400); // Wait for fade-out to complete (matching CSS transition duration)

    setTimeout(() => {
        wordDisplay.classList.remove('fade-in');
    }, 800); // Remove fade-in class after it completes
}


// Start Game
function startGame() {
    gameRunning = true;
    score = 0;
    time = 60;
    currentWordIndex = Math.floor(Math.random() * words.length); // Initialize with a random word
    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;
    textInput.value = '';
    textInput.focus();
    startButton.style.display = 'none';
    textInput.disabled = false;

    displayWord();
    startTimer();
    startBubbleGenerator();
    changeBubblesBackground(); // Initial background
    setInterval(changeBubblesBackground, 2000); // Change background every 2 seconds
}

// End Game
function endGame() {
    gameRunning = false;
    clearInterval(timerInterval);
    textInput.disabled = true;
    startButton.textContent = 'Play Again';
    startButton.style.display = 'block';
    wordDisplay.innerHTML = `<span style="color: var(--accent-color); font-size: 1.2em;">Game Over! Your final score: ${score}</span>`;
    stopBubbleGenerator();
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        time--;
        timeDisplay.textContent = time;
        if (time <= 0) {
            endGame();
        }
    }, 1000);
}

// Event Listener for text input
textInput.addEventListener('input', (e) => {
    if (!gameRunning) return;

    currentInput = e.target.value;
    const currentDisplayedWord = words[currentWordIndex];

    displayWord(); // Update styling as user types

    if (currentInput === currentDisplayedWord) {
        score++;
        scoreDisplay.textContent = score;
        nextWord();
    }
});

// Start button click
startButton.addEventListener('click', startGame);

// Initial setup
window.onload = () => {
    textInput.disabled = true;
    currentWordIndex = Math.floor(Math.random() * words.length); // Display a word initially
    displayWord();
};

/* Bubble background animations */
let bubbleInterval;

function createBubble() {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    bubblesBackground.appendChild(bubble);

    const size = Math.random() * 80 + 20; // Size between 20px and 100px
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}vw`; // Random horizontal position
    bubble.style.animationDuration = `${Math.random() * 10 + 5}s`; // 5 to 15 seconds
    bubble.style.animationDelay = `${Math.random() * 5}s`; // Delay animation start

    // Remove bubble after animation ends
    bubble.addEventListener('animationend', () => {
        bubble.remove();
    });
}

function startBubbleGenerator() {
    stopBubbleGenerator(); // Clear any existing interval
    bubbleInterval = setInterval(createBubble, 500); // Create a new bubble every 0.5 seconds
}

function stopBubbleGenerator() {
    clearInterval(bubbleInterval);
    // Remove all existing bubbles
    document.querySelectorAll('.bubble').forEach(b => b.remove());
}

function changeBubblesBackground() {
    currentBgColorIndex = (currentBgColorIndex + 1) % backgroundColors.length;
    bubblesBackground.style.background = backgroundColors[currentBgColorIndex];
}

// Call this once to ensure the initial word styling is correct
displayWord();