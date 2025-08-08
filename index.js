const cells = document.querySelectorAll('.cells');
const statusDiv = document.querySelector('.status');
let currentPlayer = 'X';
let board = Array(9).fill(null);
let gameActive = true;

// Winning combinations
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], 
  [1, 4, 7], 
  [2, 5, 8],
  [0, 4, 8], 
  [2, 4, 6]
];

// Add click listeners
cells.forEach(cell => {
  cell.addEventListener('click', handleClick);
});

// Handle cell click
function handleClick(e) {  
  const index = e.target.dataset.index;

  // Ignore clicks if game over or cell taken
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;  
  e.target.style.color = currentPlayer === 'X' ? 'rgba(22, 207, 25, 1)' : 'rgba(204, 51, 24, 1)';

  if (checkWinner(currentPlayer)) {
    statusDiv.textContent = `${currentPlayer} wins!`;
    currentPlayer == 'X' ? statusDiv.classList.add('winner-x') : statusDiv.classList.add('winner-o'); 
    gameActive = false;
    return;
  }

  if (board.every(cell => cell)) {
    statusDiv.textContent = "It's a draw!";
    statusDiv.classList.add('draw'); 
    gameActive = false;
    return;
  }

  // Switch player
  currentPlayer = (currentPlayer === 'X') ? 'O' : 'X';
  statusDiv.textContent = `Player ${currentPlayer}'s turn`;
}

// Check if current player wins
function checkWinner(player) {
  return winningCombos.some(combo => {
    return combo.every(index => board[index] === player);
  });
}

// Reset the board
function resetBoard() {
  let winner = currentPlayer == 'X' ? 'winner-x' : 'winner-o';
  statusDiv.classList.remove(winner, 'draw');
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.style.color = ''; 
  });
  statusDiv.textContent = "Player X's turn";  
}

// Initialize game status
statusDiv.textContent = "Player X's turn";
