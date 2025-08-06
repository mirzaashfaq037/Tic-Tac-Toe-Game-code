const board = document.getElementById('board');
const statusDisplay = document.getElementById('status');
const overlay = document.getElementById('overlay');
const resultMessage = document.getElementById('result-message');

let currentPlayer = 'X';
let gameActive = true;
let gameState = Array(9).fill('');

function handleCellClick(index) {
  if (!gameActive || gameState[index] !== '') return;

  gameState[index] = currentPlayer;
  renderBoard();

  if (checkWinner()) {
    resultMessage.textContent = `Player ${currentPlayer} Wins!`;
    overlay.style.display = 'flex';
    gameActive = false;
  } else if (gameState.every(cell => cell !== '')) {
    resultMessage.textContent = "It's a Draw!";
    overlay.style.display = 'flex';
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function renderBoard() {
  board.innerHTML = '';
  gameState.forEach((cell, index) => {
    const cellDiv = document.createElement('div');
    cellDiv.classList.add('cell');
    cellDiv.textContent = cell;
    cellDiv.addEventListener('click', () => handleCellClick(index));
    board.appendChild(cellDiv);
  });
}

function checkWinner() {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c];
  });
}

function resetGame() {
  currentPlayer = 'MIRZA';
  gameActive = true;
  gameState = Array(9).fill('');
  statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
  renderBoard();
}

function newGame() {
  overlay.style.display = 'none';
  resetGame();
}

renderBoard();
