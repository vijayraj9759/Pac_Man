const r = require("raylib");
const { randomNumberBetween, calculateActualPosition, calculateCellPosition } = require("./geometry");

const calculatePosition = function (grid, rowRange, colRange) {
  const position = { row: -1, col: -1 };

  while (true) {
    const rowToDraw = randomNumberBetween(rowRange.min, rowRange.max);
    const columnToDraw = randomNumberBetween(colRange.min, colRange.max);

    if (!grid[rowToDraw][columnToDraw].isObstacle) {
      position.row = rowToDraw;
      position.col = columnToDraw;
      return position;
    }
  }
}

const createPlayer = function (grid, { player: color }, startingPosition, cellSize) {
  const rowRange = { min: 4, max: 9 };
  const colRange = { min: 0, max: 9 };

  const cellPosition = calculatePosition(grid, rowRange, colRange);

  const { row, col } = cellPosition;
  const actualPosition = calculateActualPosition(row, col, startingPosition, cellSize);

  const centerDistance = cellSize / 2;
  const radius = cellSize / 3;

  actualPosition.x = actualPosition.x + centerDistance;
  actualPosition.y = actualPosition.y + centerDistance;

  return {
    cellPosition,
    actualPosition,
    radius,
    color
  }
}


const drawPlayer = function (player) {
  const { actualPosition, radius, color } = player;
  const { x, y } = actualPosition;

  r.DrawCircle(x, y, radius, color);
}


const updatePlayer = function (player, cellSize) {
  if (r.IsKeyDown(r.KEY_DOWN)) {
    player.actualPosition.y += 3;
  }
  if (r.IsKeyDown(r.KEY_UP)) {
    player.actualPosition.y -= 3;
  }
  if (r.IsKeyDown(r.KEY_LEFT)) {
    player.actualPosition.x -= 3;
  }
  if (r.IsKeyDown(r.KEY_RIGHT)) {
    player.actualPosition.x += 3;
  }

  player.cellPosition = calculateCellPosition(player.actualPosition, cellSize)
}

module.exports = {
  createPlayer,
  drawPlayer,
  updatePlayer
}