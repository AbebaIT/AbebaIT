const gridSize = 10;
const ships = [5, 4, 3, 3, 2];

const playerGrid = document.getElementById("player-grid");
const computerGrid = document.getElementById("computer-grid");
const status = document.getElementById("status");
const restartButton = document.getElementById("restart");

let playerBoard = [];
let computerBoard = [];
let gameOver = false;
let playerShipsRemaining = ships.reduce((sum, size) => sum + size, 0);
let computerShipsRemaining = playerShipsRemaining;

function createBoard() {
  return Array.from({ length: gridSize }, () =>
    Array.from({ length: gridSize }, () => ({ hasShip: false, shot: false }))
  );
}

function renderBoard(gridElement, board, revealShips) {
  gridElement.innerHTML = "";
  board.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      const cellDiv = document.createElement("div");
      cellDiv.className = "cell";
      cellDiv.dataset.row = rowIndex;
      cellDiv.dataset.col = colIndex;

      if (cell.shot && cell.hasShip) {
        cellDiv.classList.add("hit");
      } else if (cell.shot && !cell.hasShip) {
        cellDiv.classList.add("miss");
      } else if (cell.hasShip && revealShips) {
        cellDiv.classList.add("ship");
      }

      gridElement.appendChild(cellDiv);
    });
  });
}

function placeShips(board) {
  ships.forEach((size) => {
    let placed = false;
    while (!placed) {
      const horizontal = Math.random() > 0.5;
      const row = Math.floor(Math.random() * gridSize);
      const col = Math.floor(Math.random() * gridSize);

      if (canPlaceShip(board, row, col, size, horizontal)) {
        for (let i = 0; i < size; i += 1) {
          const currentRow = row + (horizontal ? 0 : i);
          const currentCol = col + (horizontal ? i : 0);
          board[currentRow][currentCol].hasShip = true;
        }
        placed = true;
      }
    }
  });
}

function canPlaceShip(board, row, col, size, horizontal) {
  const endRow = row + (horizontal ? 0 : size - 1);
  const endCol = col + (horizontal ? size - 1 : 0);

  if (endRow >= gridSize || endCol >= gridSize) {
    return false;
  }

  for (let i = 0; i < size; i += 1) {
    const currentRow = row + (horizontal ? 0 : i);
    const currentCol = col + (horizontal ? i : 0);
    if (board[currentRow][currentCol].hasShip) {
      return false;
    }
  }
  return true;
}

function updateStatus(message) {
  status.textContent = message;
}

function handlePlayerShot(event) {
  if (gameOver) {
    return;
  }
  const target = event.target;
  if (!target.classList.contains("cell")) {
    return;
  }

  const row = Number(target.dataset.row);
  const col = Number(target.dataset.col);
  const cell = computerBoard[row][col];

  if (cell.shot) {
    updateStatus("Dieses Feld wurde bereits beschossen. Wähle ein anderes.");
    return;
  }

  cell.shot = true;
  if (cell.hasShip) {
    computerShipsRemaining -= 1;
    updateStatus("Treffer! Du bist dran, solange du triffst.");
  } else {
    updateStatus("Daneben! Der Computer ist am Zug.");
  }

  renderBoard(computerGrid, computerBoard, false);

  if (computerShipsRemaining === 0) {
    endGame("Du hast gewonnen! Alle gegnerischen Schiffe sind versenkt.");
    return;
  }

  if (!cell.hasShip) {
    window.setTimeout(computerTurn, 700);
  }
}

function computerTurn() {
  if (gameOver) {
    return;
  }

  let shot = false;
  while (!shot) {
    const row = Math.floor(Math.random() * gridSize);
    const col = Math.floor(Math.random() * gridSize);
    const cell = playerBoard[row][col];

    if (!cell.shot) {
      cell.shot = true;
      shot = true;

      if (cell.hasShip) {
        playerShipsRemaining -= 1;
        updateStatus("Der Computer hat getroffen! Er schießt erneut.");
      } else {
        updateStatus("Der Computer hat verfehlt. Du bist wieder dran.");
      }

      renderBoard(playerGrid, playerBoard, true);

      if (playerShipsRemaining === 0) {
        endGame("Du hast verloren. Der Computer hat alle deine Schiffe versenkt.");
        return;
      }

      if (cell.hasShip) {
        window.setTimeout(computerTurn, 700);
      }
    }
  }
}

function endGame(message) {
  gameOver = true;
  updateStatus(message);
  renderBoard(computerGrid, computerBoard, true);
}

function startGame() {
  playerBoard = createBoard();
  computerBoard = createBoard();
  placeShips(playerBoard);
  placeShips(computerBoard);
  playerShipsRemaining = ships.reduce((sum, size) => sum + size, 0);
  computerShipsRemaining = playerShipsRemaining;
  gameOver = false;

  playerGrid.classList.add("board--player");
  renderBoard(playerGrid, playerBoard, true);
  renderBoard(computerGrid, computerBoard, false);
  updateStatus("Spiel gestartet! Schieße auf das Gegnerfeld.");
}

computerGrid.addEventListener("click", handlePlayerShot);
restartButton.addEventListener("click", startGame);

startGame();
