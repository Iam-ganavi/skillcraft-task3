const cells = document.querySelectorAll("[data-cell]");
const board = document.getElementById("board");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

cells.forEach(cell => {
  cell.addEventListener("click", handleClick, { once: true });
});

restartBtn.addEventListener("click", restartGame);

function handleClick(e) {
  const cell = e.target;
  if (!gameActive) return;
  
  cell.textContent = currentPlayer;
  cell.classList.add("taken");

  if (checkWin(currentPlayer)) {
    message.textContent = `${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if ([...cells].every(cell => cell.textContent !== "")) {
    message.textContent = "It's a Draw! 😐";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  message.textContent = `${currentPlayer}'s Turn`;
}

function checkWin(player) {
  return winningCombinations.some(combination => {
    return combination.every(index => {
      return cells[index].textContent === player;
    });
  });
}

function restartGame() {
  currentPlayer = "X";
  gameActive = true;
  message.textContent = "X's Turn";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
    cell.addEventListener("click", handleClick, { once: true });
  });
}
