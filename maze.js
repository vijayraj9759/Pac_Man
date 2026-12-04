const r = require("raylib");
const { calculateActualPosition } = require("./geometry");
const { getObstaclesPositions, markObstacles } = require("./obstacles");

const initializeGround = (rows, columns, cellSize, color) => {
  return [..." ".repeat(rows)].map((element, row) => {

    return [..." ".repeat(columns)].map((element, col) => {
      const position = calculateActualPosition(row, col, cellSize);

      return {
        shape: {
          x: position.x,
          y: position.y,
          width: cellSize.width,
          height: cellSize.height
        },
        isObstacle: false,
        color
      }

    })

  });
};

const createMaze = (config) => {
  const { rows, columns, cellSize, color } = config;
  const obstaclePositions = getObstaclesPositions();

  const ground = initializeGround(rows, columns, cellSize, color.ground);

  markObstacles(obstaclePositions, ground, color.obstacle);

  return ground;
}

const drawMaze = (maze) => {
  maze.map(row => {
    row.map((cell) => {
      const { shape, color } = cell;
      r.DrawRectangleRec(shape, color);
    })
  })
}

module.exports = {
  createMaze,
  drawMaze,
}