const { randomNumberBetween } = require("./geometry");
const { addObstacles, getObstaclesPositions } = require("./obstacles");

const createGround = function () {
  const grid = [];
  const noOfRows = 10;
  const noOfColumns = 10;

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

  const obstaclePoints = getObstaclesPositions();
  const rangeOfObstcles = { min: 1, max: 4 };

  for (const point of obstaclePoints) {
    const { min, max } = rangeOfObstcles;
    const noOfObstacles = randomNumberBetween(min, max);
    addObstacles(grid, point, noOfObstacles);
  }

  return { grid };
}


module.exports = {
  createGround,
}