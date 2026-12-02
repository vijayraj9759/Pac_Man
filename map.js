const r = require("raylib");
const { calculateActualPosition } = require("./geometry");
const { getObstaclesPositions, initializeObstacles } = require("./obstacles");

// const initializeGrid = function (rows, columns, startingPosition, cellSize) {
//   const grid = [];

//   for (let i = 0; i < rows; i++) {
//     const row = [];

//     for (let j = 0; j < columns; j++) {
//       const cell = {
//         isObstacle: false,
//         position: calculateActualPosition(i, j, startingPosition, cellSize),
//         color: r.GRAY
//       }
//       row.push(cell);
//     }

//     grid.push(row);
//   }

//   return grid;
// }

const initializeGrid = (rows, columns, startingPosition, cellSize) => {
  return [..." ".repeat(rows)].map((element, row) => {

    return [..." ".repeat(columns)].map((element, col) => ({
      isObstacle: false,
      position: calculateActualPosition(row, col, startingPosition, cellSize),
      color: r.GRAY
    }))

  });
}

const createMap = function (config, startingPosition, cellSize) {
  const { rows, columns, obstaclesRange } = config;

  let grid = initializeGrid(rows, columns, startingPosition, cellSize);

  const obstaclePoints = getObstaclesPositions();
  grid = initializeObstacles(grid, obstaclePoints, obstaclesRange);

  return { grid };
}

const drawMap = function ({ grid }, cellSize) {
  grid.map(row => {

    row.map((cell) => {
      const { position, color } = cell;
      r.DrawRectangle(position.x, position.y, cellSize, cellSize, color)
    })
  })
}


module.exports = {
  createMap,
  drawMap,
}