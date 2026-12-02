const r = require("raylib");
const { randomNumberBetween, calculateActualPosition } = require("./geometry");
const { addObstacles, getObstaclesPositions, initializeObstacles } = require("./obstacles");


const initializeGrid = function (rows, columns, startingPosition, cellSize) {
  const grid = [];

  for (let i = 0; i < rows; i++) {
    const row = [];

    for (let j = 0; j < columns; j++) {
      const cell = {
        isObstacle: false,
        position: calculateActualPosition(i, j, startingPosition, cellSize),
        color: r.GRAY
      }
      row.push(cell);
    }

    grid.push(row);
  }

  return grid;
}

const createMap = function (config, startingPosition, cellSize) {
  const { rows, columns, obstaclesRange } = config;

  let grid = initializeGrid(rows, columns, startingPosition, cellSize);

  const obstaclePoints = getObstaclesPositions();
  grid = initializeObstacles(grid, obstaclePoints, obstaclesRange);

  return { grid };
}

const drawCell = function (position, size, color) {
  r.DrawRectangle(position.x, position.y, size, size, color);
}

const drawMap = function (ground, startingPosition, cellSize) {
  const { grid } = ground;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {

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