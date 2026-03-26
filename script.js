/* ===== DIGITAL RECIPE TREASURE HUNT - GAME LOGIC ===== */

// ===== GAME DATA =====
const gameData = {
    clues: [
        {
            question: "I am white and sweet, used to make tea sweeter. What am I? 🍬",
            answer: "sugar",
            hint: "It's what makes your morning coffee or tea sweet!",
            reward: "💡 TIP: Always add sugar to recipes at the end when baking to ensure even distribution and better texture!"
        },
        {
            question: "I am yellow, come from hens, and are used in baking and cooking. What am I? 🥚",
            answer: "egg",
            hint: "You need 2-3 for most cake recipes!",
            reward: "💡 TIP: Room temperature eggs mix better with other ingredients. Take them out 30 minutes before baking!"
        },
        {
            question: "I am a white powder, used to make breads rise. What am I? 🍞",
            answer: "yeast",
            hint: "It's alive! It needs warmth to activate.",
            reward: "💡 TIP: Yeast dies in hot water (over 110°F). Always use warm water (100-110°F) to activate it!"
        },
        {
            question: "I am a yellow liquid from cows, used in many recipes. What am I? 🥛",
            answer: "milk",
            hint: "You use it in pancakes, cakes, and many more!",
            reward: "💡 TIP: For richer flavor, try using buttermilk instead of regular milk in pancakes and biscuits!"
        },
        {
            question: "I am a red fruit used in salads and sauces. What am I? 🍅",
            answer: "tomato",
            hint: "Pizza sauce and salsa are made from me!",
            reward: "💡 TIP: Add a pinch of sugar to tomato sauce to balance the acidity and enhance the flavor!"
        },
        {
            question: "I am a golden liquid from bees, used in tea and baking. What am I? 🍯",
            answer: "honey",
            hint: "It's natural and sweeter than sugar!",
            reward: "💡 TIP: When baking with honey, reduce other liquids by 25% and lower oven temperature by 25°F!"
        },
        {
            question: "I am a green vegetable that pops when you bite me. What am I? 🥦",
            answer: "broccoli",
            hint: "I'm a superfood rich in vitamins!",
            reward: "💡 TIP: Don't overcook broccoli! It should be bright green and slightly crisp for maximum nutrition!"
        }
    ],
    finalRecipe: {
        name: "Classic Homemade Pancakes 🥞",
        description: "Fluffy, golden pancakes that will make your morning special!",
        ingredients: [
            "2 cups all-purpose flour",
            "2 tablespoons sugar",
            "2 teaspoons baking powder",
            "1 teaspoon salt",
            "2 eggs (room temperature)",
            "1¾ cups milk (room temperature)",
            "¼ cup melted butter",
            "2 tablespoons honey",
            "1 teaspoon vanilla extract"
        ],
        steps: [
            "Mix dry ingredients: In a large bowl, whisk flour, sugar, baking powder, and salt.",
            "Mix wet ingredients: In another bowl, beat eggs, then add milk, melted butter, honey, and vanilla.",
            "Combine: Pour wet ingredients into dry ingredients. Stir until just combined (lumps are okay!).",
            "Rest: Let batter sit for 5 minutes while you heat the pan.",
            "Cook: Heat a non-stick pan over medium heat. Pour ¼ cup batter for each pancake.",
            "Flip: When bubbles form on surface and edges look set (about 2-3 minutes), flip and cook 1-2 more minutes.",
            "Serve: Stack pancakes, add butter and maple syrup. Enjoy! 🍯"
        ]
    }
};

// ===== GAME STATE =====
let gameState = {
    currentLevel: 0,
    score: 0,
    timeLeft: 300, // 5 minutes in seconds
    hintsUsed: 0,
    soundEnabled: true,
    isGameActive: false,
    isPaused: false,
    startTime: null
};

// ===== DOM ELEMENTS =====
const elements = {
    // Screens
    startScreen: document.getElementById('startScreen'),
    gameScreen: document.getElementById('gameScreen'),
    finalScreen: document.getElementById('finalScreen'),
    
    // Buttons
    startBtn: document.getElementById('startBtn'),
    submitBtn: document.getElementById('submitBtn'),
    hintBtn: document.getElementById('hintBtn'),
    nextClueBtn: document.getElementById('nextClueBtn'),
    restartBtn: document.getElementById('restartBtn'),
    darkModeBtn: document.getElementById('darkModeBtn'),
    soundBtn: document.getElementById('soundBtn'),
    
    // Inputs
    answerInput: document.getElementById('answerInput'),
    
    // Display Elements
    levelIndicator: document.getElementById('levelIndicator'),
    scoreDisplay: document.getElementById('scoreDisplay'),
    progressFill: document.getElementById('progressFill'),
    timerDisplay: document.getElementById('timerDisplay'),
    clueNumber: document.getElementById('clueNumber'),
    clueQuestion: document.getElementById('clueQuestion'),
    hintText: document.getElementById('hintText'),
    errorMessage: document.getElementById('errorMessage'),
    errorText: document.getElementById('errorText'),
    rewardSection: document.getElementById('rewardSection'),
    rewardTip: document.getElementById('rewardTip'),
    
    // Final Screen
    finalScore: document.getElementById('finalScore'),
    timeTaken: document.getElementById('timeTaken'),
    recipeName: document.getElementById('recipeName'),
    recipeContent: document.getElementById('recipeContent'),
    
    // Timer
    timer: document.getElementById('timer')
};

// ===== AUDIO CONTEXT =====
let audioContext = null;

// ===== INITIALIZATION =====
function init() {
    loadGameState();
    setupEventListeners();
    checkDarkMode();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    elements.startBtn.addEventListener('click', startGame);
    elements.submitBtn.addEventListener('click', checkAnswer);
    elements.hintBtn.addEventListener('click', showHint);
    elements.nextClueBtn.addEventListener('click', nextLevel);
    elements.restartBtn.addEventListener('click', restartGame);
    elements.darkModeBtn.addEventListener('click', toggleDarkMode);
    elements.soundBtn.addEventListener('click', toggleSound);
    
    // Enter key to submit
    elements.answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
}

// ===== GAME FUNCTIONS =====
function startGame() {
    if (!gameState.isGameActive) {
        gameState.isGameActive = true;
        gameState.startTime = Date.now();
        startTimer();
    }
    
    showScreen('game');
    displayCurrentClue();
    updateProgress();
    saveGameState();
}

function displayCurrentClue() {
    const clue = gameData.clues[gameState.currentLevel];
    elements.clueNumber.textContent = `Clue #${gameState.currentLevel + 1}`;
    elements.clueQuestion.textContent = clue.question;
    elements.answerInput.value = '';
    elements.answerInput.focus();
    
    // Reset UI
    elements.hintText.classList.add('hidden');
    elements.errorMessage.classList.add('hidden');
    elements.rewardSection.classList.add('hidden');
    elements.hintBtn.disabled = false;
    elements.hintBtn.classList.remove('hidden');
}

function checkAnswer() {
    const userAnswer = elements.answerInput.value.trim().toLowerCase();
    const correctAnswer = gameData.clues[gameState.currentLevel].answer.toLowerCase();
    
    if (!userAnswer) {
        showError('Please enter an answer!');
        return;
    }
    
    // Check if answer is correct (allowing some variations)
    if (userAnswer === correctAnswer || userAnswer.includes(correctAnswer)) {
        handleCorrectAnswer();
    } else {
        showError('Wrong answer! Try again. 🤔');
        playWrongSound();
    }
}

function handleCorrectAnswer() {
    // Add score for correct answer
    const baseScore = 100;
    const timeBonus = Math.floor(gameState.timeLeft / 10);
    gameState.score += baseScore + timeBonus;
    
    // Show reward
    const clue = gameData.clues[gameState.currentLevel];
    elements.rewardTip.textContent = clue.reward;
    elements.rewardSection.classList.remove('hidden');
    elements.hintBtn.classList.add('hidden');
    elements.errorMessage.classList.add('hidden');
    
    // Play success animation and sound
    playCorrectSound();
    celebrateCorrect();
    
    // Check if it's the last clue
    if (gameState.currentLevel >= gameData.clues.length - 1) {
        elements.nextClueBtn.textContent = 'Reveal Recipe 🏆';
    } else {
        elements.nextClueBtn.textContent = 'Next Clue ➡️';
    }
}

function nextLevel() {
    gameState.currentLevel++;
    
    if (gameState.currentLevel >= gameData.clues.length) {
        // Game complete!
        endGame();
    } else {
        updateProgress();
        displayCurrentClue();
        saveGameState();
    }
}

function showHint() {
    const clue = gameData.clues[gameState.currentLevel];
    elements.hintText.textContent = `💡 ${clue.hint}`;
    elements.hintText.classList.remove('hidden');
    
    // Reduce score for using hint
    gameState.score = Math.max(0, gameState.score - 10);
    gameState.hintsUsed++;
    updateScore();
    
    // Disable hint button after use
    elements.hintBtn.disabled = true;
}

function showError(message) {
    elements.errorText.textContent = message;
    elements.errorMessage.classList.remove('hidden');
}

function updateProgress() {
    const progress = ((gameState.currentLevel + 1) / gameData.clues.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.levelIndicator.textContent = `Clue ${gameState.currentLevel + 1}/${gameData.clues.length}`;
    elements.scoreDisplay.textContent = `Score: ${gameState.score}`;
}

function updateScore() {
    elements.scoreDisplay.textContent = `Score: ${gameState.score}`;
}

// ===== TIMER FUNCTIONS =====
let timerInterval = null;

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        if (!gameState.isPaused && gameState.isGameActive) {
            gameState.timeLeft--;
            updateTimerDisplay();
            
            // Time warning
            if (gameState.timeLeft <= 60) {
                elements.timer.classList.add('timer-warning');
            }
            
            // Time's up
            if (gameState.timeLeft <= 0) {
                endGame();
            }
            
            saveGameState();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timeLeft / 60);
    const seconds = gameState.timeLeft % 60;
    elements.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// ===== END GAME =====
function endGame() {
    gameState.isGameActive = false;
    clearInterval(timerInterval);
    
    // Calculate final time
    const timeUsed = 300 - gameState.timeLeft;
    const minutes = Math.floor(timeUsed / 60);
    const seconds = timeUsed % 60;
    
    // Add time bonus
    if (gameState.timeLeft > 0) {
        gameState.score += 50; // Time bonus for completing before time runs out
    }
    
    // Display final screen
    elements.finalScore.textContent = gameState.score;
    elements.timeTaken.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Display recipe
    displayRecipe();
    
    showScreen('final');
    saveGameState();
}

function displayRecipe() {
    const recipe = gameData.finalRecipe;
    elements.recipeName.textContent = recipe.name;
    
    let recipeHTML = `<p>${recipe.description}</p>`;
    
    recipeHTML += `<h4>📝 Ingredients:</h4><ul>`;
    recipe.ingredients.forEach(ing => {
        recipeHTML += `<li>${ing}</li>`;
    });
    recipeHTML += `</ul>`;
    
    recipeHTML += `<h4>👩‍🍳 Steps:</h4><ol>`;
    recipe.steps.forEach(step => {
        recipeHTML += `<li>${step}</li>`;
    });
    recipeHTML += `</ol>`;
    
    elements.recipeContent.innerHTML = recipeHTML;
}

function restartGame() {
    // Reset game state
    gameState = {
        currentLevel: 0,
        score: 0,
        timeLeft: 300,
        hintsUsed: 0,
        soundEnabled: gameState.soundEnabled,
        isGameActive: false,
        isPaused: false,
        startTime: null
    };
    
    // Clear saved state
    localStorage.removeItem('recipeTreasureHunt');
    
    // Reset UI
    elements.timer.classList.remove('timer-warning');
    updateTimerDisplay();
    
    // Show start screen
    showScreen('start');
}

// ===== SCREEN MANAGEMENT =====
function showScreen(screenName) {
    // Hide all screens
    elements.startScreen.classList.add('hidden');
    elements.gameScreen.classList.add('hidden');
    elements.finalScreen.classList.add('hidden');
    
    // Show requested screen
    switch (screenName) {
        case 'start':
            elements.startScreen.classList.remove('hidden');
            break;
        case 'game':
            elements.gameScreen.classList.remove('hidden');
            break;
        case 'final':
            elements.finalScreen.classList.remove('hidden');
            break;
    }
}

// ===== LOCAL STORAGE =====
function saveGameState() {
    localStorage.setItem('recipeTreasureHunt', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('recipeTreasureHunt');
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState = { ...gameState, ...parsed };
        updateTimerDisplay();
        
        // Resume game if in progress
        if (gameState.currentLevel > 0 && gameState.currentLevel < gameData.clues.length) {
            showScreen('game');
            displayCurrentClue();
            updateProgress();
            
            if (gameState.isGameActive) {
                startTimer();
            }
        } else if (gameState.currentLevel >= gameData.clues.length) {
            // Game was completed, show final screen
            showScreen('final');
            elements.finalScore.textContent = gameState.score;
            displayRecipe();
        }
    }
}

// ===== DARK MODE =====
function checkDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.setAttribute('data-theme', 'dark');
    }
}

function toggleDarkMode() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('darkMode', 'false');
        elements.darkModeBtn.textContent = '🌙';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('darkMode', 'true');
        elements.darkModeBtn.textContent = '☀️';
    }
}

// ===== SOUND EFFECTS =====
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playCorrectSound() {
    if (!gameState.soundEnabled) return;
    
    initAudio();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

function playWrongSound() {
    if (!gameState.soundEnabled) return;
    
    initAudio();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.4);
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    elements.soundBtn.textContent = gameState.soundEnabled ? '🔊' : '🔇';
    saveGameState();
}

// ===== ANIMATIONS =====
function celebrateCorrect() {
    const rewardCard = document.querySelector('.reward-card');
    if (rewardCard) {
        rewardCard.style.animation = 'none';
        rewardCard.offsetHeight; // Trigger reflow
        rewardCard.style.animation = 'celebrate 0.5s ease';
    }
}

// ===== START THE GAME =====
init();