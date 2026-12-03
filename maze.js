const r = require("raylib");
const { calculateActualPosition } = require("./geometry");
const { getObstaclesPositions, markObstacles } = require("./obstacles");

const initializeGrid = (rows, columns, startingPosition, cellSize) => {
  return [..." ".repeat(rows)].map((element, row) => {

    return [..." ".repeat(columns)].map((element, col) => ({
      isObstacle: false,
      position: calculateActualPosition(row, col, startingPosition, cellSize),
      color: r.BLACK
    }))

  });
}

const createMap = function (config, startingPosition, cellSize) {
  const { rows, columns } = config;

  let grid = initializeGrid(rows, columns, startingPosition, cellSize);

  const obstaclePoints = getObstaclesPositions();
  grid = markObstacles(obstaclePoints, grid);

  return { grid };
}

const drawMap = function ({ grid }, cellSize) {
  grid.map(row => {

    row.map((cell) => {
      const { position, color } = cell;
      r.DrawRectangle(position.x, position.y, cellSize.width, cellSize.height, color)
    })
  })
}


module.exports = {
  createMap,
  drawMap,
}