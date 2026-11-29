const r = require("raylib");
const { randomNumberBetween, calculateActualPosition } = require("./geometry");
const { addObstacles, getObstaclesPositions } = require("./obstacles");


const initializeGrid = function (noOfRows, noOfColumns) {
  const grid = [];

  for (let i = 0; i < noOfRows; i++) {
    const row = [];
    for (let j = 0; j < noOfColumns; j++) {
      const cell = {
        isObstacle: false,
      }
      row.push(cell);
    }

    grid.push(row);
  }

  return grid;
}

const createGround = function () {
  const noOfRows = 10;
  const noOfColumns = 10;

  const grid = initializeGrid(noOfRows, noOfColumns);

  const obstaclePoints = getObstaclesPositions();
  const rangeOfObstcles = { min: 1, max: 4 };

  for (const point of obstaclePoints) {
    const { min, max } = rangeOfObstcles;
    const noOfObstacles = randomNumberBetween(min, max);
    addObstacles(grid, point, noOfObstacles);
  }

  return { grid };
}

const drawCell = function (position, size, color) {
  r.DrawRectangle(position.x, position.y, size, size, color);
}

const drawGround = function (ground, startingPosition, cellSize) {
  const { grid } = ground;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      const position = calculateActualPosition(i, j, startingPosition, cellSize);
      const color = grid[i][j].isObstacle ? r.RED : r.GRAY;

      drawCell(position, cellSize, color);
    }
  }
}


module.exports = {
  createGround,
  drawGround,
}