const { randomNumberBetween } = require("./geometry");

const getObstaclesPositions = function () {
  // Obstacles Positions is manual here.
  return [
    { x: 0, y: 0 }, { x: 0, y: 9 }, { x: 9, y: 0 }, { x: 9, y: 9 }, { x: 5, y: 5 }, { x: 8, y: 5 }, { x: 0, y: 5 }, { x: 5, y: 0 }, { x: 5, y: 9 }, { x: 2, y: 3 }
  ];
}

const initializeObstacles = function (grid, obstaclePoints, obstaclesRange) {
  const { min, max } = obstaclesRange;
  console.log(min, max);

  for (const point of obstaclePoints) {
    const noOfObstacles = randomNumberBetween(min, max);
    console.log(point);
    addObstacles(grid, point, noOfObstacles);
  }

  return grid;
}

const findNextObstacle = function (grid, currObstacle) {
  const up = 1;
  const right = 2;
  const down = 3;
  const left = 4;
  const directionRange = { min: 1, max: 4 };

  const direction = randomNumberBetween(directionRange.min, directionRange.max);
  const position = { x: -1, y: -1 };

  switch (direction) {
    case up:
      position.x = Math.max(0, currObstacle.x - 1);
      position.y = currObstacle.y;
      break;

    case right:
      position.x = currObstacle.x
      position.y = Math.min(grid[0].length - 1, currObstacle.y + 1);
      break;

    case down:
      position.x = Math.min(currObstacle.x + 1, grid.length - 1);
      position.y = currObstacle.y;
      break;

    case left:
      position.x = currObstacle.x;
      position.y = Math.max(0, currObstacle.y - 1);
      break;
  }

  return position;
}

const addObstacles = function (grid, currPosition, noOfObstacles) {
  let obstacleToAdd = currPosition;

  for (let i = 0; i <= noOfObstacles; i++) {
    grid[obstacleToAdd.x][obstacleToAdd.y].isObstacle = true;

    obstacleToAdd = findNextObstacle(grid, obstacleToAdd);
  }

  return grid;
}


module.exports = {
  addObstacles,
  getObstaclesPositions,
  initializeObstacles,
}