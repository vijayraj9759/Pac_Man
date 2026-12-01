const r = require("raylib");
const { randomNumberBetween, calculateActualPosition } = require("./geometry");
const { addObstacles, getObstaclesPositions, initializeObstacles } = require("./obstacles");


const initializeGrid = function (rows, columns) {
  const grid = [];

  for (let i = 0; i < rows; i++) {
    const row = [];

    for (let j = 0; j < columns; j++) {
      const cell = {
        isObstacle: false,
      }
      row.push(cell);
    }

    grid.push(row);
  }

  return grid;
}

const createMap = function ({ rows, columns, obstaclesRange }) {
  const grid = initializeGrid(rows, columns);

  const obstaclePoints = getObstaclesPositions();

  initializeObstacles(grid, obstaclePoints, obstaclesRange);

  return { grid };
}

const drawCell = function (position, size, color) {
  r.DrawRectangle(position.x, position.y, size, size, color);
}

const drawMap = function (ground, startingPosition, cellSize) {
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
  createMap,
  drawMap,
}