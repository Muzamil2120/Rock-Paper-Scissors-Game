let userScore = 0;
let compScore = 0;
let winStreak = 0;
let gamehistory = [];

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const winStreakPara = document.querySelector("#win-streak");
const resetBtn = document.querySelector("#reset-btn");
const historyBtn = document.querySelector("#history-btn");
const gameHistory = document.querySelector("#game-history");
const historyList = document.querySelector("#history-list");
const userChoiceDisplay = document.querySelector("#user-choice");
const compChoiceDisplay = document.querySelector("#comp-choice");
const confetti = document.querySelector("#confetti");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.className = "draw";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    winStreak++;
    userScorePara.innerText = userScore;
    winStreakPara.innerText = winStreak;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.className = "win";
    createConfetti();
  } else {
    compScore++;
    winStreak = 0;
    compScorePara.innerText = compScore;
    winStreakPara.innerText = winStreak;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.className = "lose";
  }
  
  // Add to game history
  addToHistory(userChoice, compChoice, userWin ? "win" : "lose");
};

const addToHistory = (userChoice, compChoice, result) => {
  const historyItem = {
    user: userChoice,
    comp: compChoice,
    result: result,
    time: new Date().toLocaleTimeString()
  };
  
  gameHistory.unshift(historyItem);
  if (gameHistory.length > 10) {
    gameHistory.pop();
  }
  
  updateHistoryDisplay();
};

const updateHistoryDisplay = () => {
  if (gameHistory.length === 0) {
    historyList.innerHTML = '<p class="no-history">No games played yet</p>';
    return;
  }
  
  historyList.innerHTML = gameHistory.map(item => `
    <div class="history-item">
      <div>
        <i class="fas fa-hand-${item.user === 'rock' ? 'rock' : item.user === 'paper' ? 'paper' : 'scissors'}"></i>
        vs
        <i class="fas fa-hand-${item.comp === 'rock' ? 'rock' : item.comp === 'paper' ? 'paper' : 'scissors'}"></i>
      </div>
      <div class="history-result ${item.result}">${item.result.toUpperCase()}</div>
      <div>${item.time}</div>
    </div>
  `).join('');
};

const createConfetti = () => {
  confetti.innerHTML = '';
  const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];
  
  for (let i = 0; i < 100; i++) {
    const confettiPiece = document.createElement('div');
    confettiPiece.className = 'confetti-piece';
    confettiPiece.style.left = Math.random() * 100 + '%';
    confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confettiPiece.style.animationDelay = Math.random() * 3 + 's';
    confetti.appendChild(confettiPiece);
  }
  
  setTimeout(() => {
    confetti.innerHTML = '';
  }, 3000);
};

const playGame = (userChoice) => {
  // Show user choice
  userChoiceDisplay.className = `choice-display ${userChoice}`;
  userChoiceDisplay.innerHTML = `<i class="fas fa-hand-${userChoice === 'rock' ? 'rock' : userChoice === 'paper' ? 'paper' : 'scissors'}"></i>`;
  
  // Generate computer choice
  const compChoice = genCompChoice();
  
  // Show computer choice with delay
  setTimeout(() => {
    compChoiceDisplay.className = `choice-display ${compChoice}`;
    compChoiceDisplay.innerHTML = `<i class="fas fa-hand-${compChoice === 'rock' ? 'rock' : compChoice === 'paper' ? 'paper' : 'scissors'}"></i>`;
    
    if (userChoice === compChoice) {
      drawGame();
      addToHistory(userChoice, compChoice, "draw");
    } else {
      let userWin = true;
      if (userChoice === "rock") {
        userWin = compChoice === "paper" ? false : true;
      } else if (userChoice === "paper") {
        userWin = compChoice === "scissors" ? false : true;
      } else {
        userWin = compChoice === "rock" ? false : true;
      }
      showWinner(userWin, userChoice, compChoice);
    }
  }, 1000);
};

const resetGame = () => {
  // Reset scores and streak
  userScore = 0;
  compScore = 0;
  winStreak = 0;
  
  // Update UI
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  winStreakPara.innerText = winStreak;
  msg.innerText = "Game reset! Make your choice!";
  msg.className = "";
  
  // Reset choice displays
  userChoiceDisplay.className = "choice-display";
  userChoiceDisplay.innerHTML = '<i class="fas fa-question"></i>';
  
  compChoiceDisplay.className = "choice-display";
  compChoiceDisplay.innerHTML = '<i class="fas fa-question"></i>';
  
  // Show notification
  showNotification("Game has been reset!");
};

const showNotification = (message) => {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 500);
  }, 2000);
};

// Event listeners
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("data-choice");
    playGame(userChoice);
  });
});

resetBtn.addEventListener("click", resetGame);

historyBtn.addEventListener("click", () => {
  if (gameHistory.style.display === "none" || !gameHistory.style.display) {
    gameHistory.style.display = "block";
    historyBtn.innerHTML = '<i class="fas fa-times"></i> Hide History';
  } else {
    gameHistory.style.display = "none";
    historyBtn.innerHTML = '<i class="fas fa-history"></i> Game History';
  }
});

// Initialize history display
updateHistoryDisplay();

// Add notification styles
const style = document.createElement('style');
style.textContent = `
  .notification {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 12px 20px;
    border-radius: 30px;
    z-index: 1000;
    transition: opacity 0.5s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 215, 0, 0.5);
  }
`;
document.head.appendChild(style);