const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetButton = document.getElementById('reset');
const playerXCard = document.getElementById('playerX');
const playerOCard = document.getElementById('playerO');

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let winningLine = [];

function updateActivePlayerCard() {
  playerXCard.classList.toggle('active', currentPlayer === 'X' && !gameOver);
  playerOCard.classList.toggle('active', currentPlayer === 'O' && !gameOver);
}

function renderBoard() {
  boardElement.innerHTML = '';

  board.forEach((value, index) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.type = 'button';
    cell.textContent = value;

    if (value === 'X') cell.classList.add('x');
    if (value === 'O') cell.classList.add('o');
    if (winningLine.includes(index)) cell.classList.add('win');

    if (value || gameOver) {
      cell.disabled = true;
    }

    cell.addEventListener('click', () => handleMove(index));
    boardElement.appendChild(cell);
  });
}

function checkWinner() {
  for (const line of winPatterns) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  return null;
}

function handleMove(index) {
  if (board[index] || gameOver) return;

  board[index] = currentPlayer;

  const result = checkWinner();
  if (result) {
    const { winner, line } = result;
    winningLine = line;
    statusElement.innerHTML = `🎉 بازیکن <span class="player-${winner.toLowerCase()}">${winner}</span> برنده شد`;
    gameOver = true;
    updateActivePlayerCard();
    renderBoard();
    return;
  }

  if (board.every((cell) => cell)) {
    statusElement.textContent = '🤝 بازی مساوی شد';
    gameOver = true;
    updateActivePlayerCard();
    renderBoard();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusElement.innerHTML = `نوبت بازیکن <span class="player-${currentPlayer.toLowerCase()}">${currentPlayer}</span>`;
  updateActivePlayerCard();
  renderBoard();
}

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  winningLine = [];
  statusElement.innerHTML = 'نوبت بازیکن <span class="player-x">X</span>';
  updateActivePlayerCard();
  renderBoard();
}

resetButton.addEventListener('click', resetGame);

resetGame();
