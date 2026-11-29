const r = require("raylib");
const { randomNumberBetween, calculatePosition } = require("./geometry");

const calculatePositionOfPlayer = function (grid, rowRange, colRange) {
  const position = { x: -1, y: -1 };

  while (true) {
    const row = randomNumberBetween(rowRange.min, rowRange.max);
    const column = randomNumberBetween(colRange.min, colRange.max);

    if (!grid[row][column].isObstacle) {
      position.x = row;
      position.y = column;
      return position
    }
  }
}

const createPlayer = function (grid, { player: color }) {
  const rowRange = { min: 4, max: 9 };
  const colRange = { min: 0, max: 9 };

  const position = calculatePositionOfPlayer(grid, rowRange, colRange);

  return {
    position,
    color
  }
}


const drawPlayer = function (player, startingPosition, cellSize) {
  const { position, color } = player;
  const positionToDraw = calculatePosition(position.x, position.y, startingPosition, cellSize);

  const centerDistance = cellSize / 2;
  const radius = cellSize / 3;

  let { x, y } = positionToDraw;

  x = x + centerDistance;
  y = y + centerDistance;

  r.DrawCircle(x, y, radius, color);
}

module.exports = {
  createPlayer,
  drawPlayer
}