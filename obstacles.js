const r = require("raylib");

const getObstaclesPositions = () => {
  return [
    { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
    { row: 0, col: 3 }, { row: 0, col: 4 }, { row: 0, col: 5 },
    { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 0, col: 8 },
    { row: 0, col: 9 }, { row: 0, col: 10 }, { row: 0, col: 11 },
    { row: 0, col: 12 }, { row: 0, col: 13 }, { row: 0, col: 14 },
    { row: 0, col: 15 }, { row: 0, col: 16 }, { row: 0, col: 17 },
    { row: 0, col: 18 }, { row: 0, col: 19 }, { row: 1, col: 0 },
    { row: 1, col: 19 }, { row: 2, col: 0 }, { row: 2, col: 19 },
    { row: 3, col: 0 }, { row: 3, col: 19 }, { row: 4, col: 0 },
    { row: 4, col: 19 }, { row: 5, col: 0 }, { row: 5, col: 19 },
    { row: 6, col: 0 }, { row: 6, col: 19 }, { row: 7, col: 0 },
    { row: 7, col: 19 }, { row: 8, col: 0 }, { row: 8, col: 19 },
    { row: 9, col: 0 }, { row: 9, col: 19 }, { row: 10, col: 0 },
    { row: 10, col: 19 }, { row: 11, col: 0 }, { row: 11, col: 19 },
    { row: 12, col: 0 }, { row: 12, col: 19 }, { row: 13, col: 0 },
    { row: 13, col: 19 }, { row: 14, col: 0 }, { row: 14, col: 19 },
    { row: 15, col: 0 }, { row: 15, col: 19 }, { row: 16, col: 0 },
    { row: 16, col: 19 }, { row: 17, col: 0 }, { row: 17, col: 19 },
    { row: 18, col: 0 }, { row: 18, col: 19 }, { row: 19, col: 0 },
    { row: 19, col: 19 }, { row: 20, col: 0 }, { row: 20, col: 1 },
    { row: 20, col: 2 }, { row: 20, col: 3 }, { row: 20, col: 4 },
    { row: 20, col: 5 }, { row: 20, col: 6 }, { row: 20, col: 7 },
    { row: 20, col: 8 }, { row: 20, col: 9 }, { row: 20, col: 10 },
    { row: 20, col: 11 }, { row: 20, col: 12 }, { row: 20, col: 13 },
    { row: 20, col: 14 }, { row: 20, col: 15 }, { row: 20, col: 16 },
    { row: 20, col: 17 }, { row: 20, col: 18 }, { row: 20, col: 19 }
  ]
}

const markObstacles = (obstaclePoints, grid) => {
  obstaclePoints.map((point) => {
    grid[point.row][point.col].isObstacle = true;
    grid[point.row][point.col].color = r.BLUE
  })

  return grid;
}

module.exports = {
  getObstaclesPositions,
  markObstacles
}