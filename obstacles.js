const { randomNumberBetween, neighbourByDirection } = require("./geometry");

const getObstaclesPositions = function () {
  // Obstacles Positions is manual here.
  return [
    { row: 0, col: 0 }, { row: 0, col: 9 }, { row: 9, col: 0 }, { row: 9, col: 9 }, { row: 5, col: 5 },
    { row: 8, col: 5 }, { row: 0, col: 5 }, { row: 5, col: 0 }, { row: 5, col: 9 }, { row: 2, col: 3 }
  ];
}

const findNextObstacle = function (grid, currObstacle) {
  const directionRange = { min: 1, max: 4 };
  const direction = randomNumberBetween(directionRange.min, directionRange.max);

  const position = neighbourByDirection(direction)(currObstacle, grid);

  return position;
}

const addObstacles = function (grid, currPosition, noOfObstacles) {
  let obstaclePosition = currPosition;

  for (let i = 0; i <= noOfObstacles; i++) {
    grid[obstaclePosition.row][obstaclePosition.col].isObstacle = true;
    obstaclePosition = findNextObstacle(grid, obstaclePosition);
  }

  return grid;
}

const initializeObstacles = function (grid, obstaclePositions, obstaclesRange) {
  const { min, max } = obstaclesRange;

  for (const position of obstaclePositions) {
    const noOfObstacles = randomNumberBetween(min, max);
    addObstacles(grid, position, noOfObstacles);
  }

  return grid;
}

module.exports = {
  addObstacles,
  getObstaclesPositions,
  initializeObstacles,
}