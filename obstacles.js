const r = require("raylib");

const getObstaclesPositions = () => {
  return [
    { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 }, { row: 0, col: 4 }, { row: 0, col: 5 },
    { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 0, col: 8 }, { row: 0, col: 9 }, { row: 1, col: 9 }, { row: 2, col: 9 },
    { row: 0, col: 10 }, { row: 0, col: 11 }, { row: 0, col: 12 }, { row: 0, col: 13 }, { row: 0, col: 14 }, { row: 0, col: 15 },
    { row: 0, col: 16 }, { row: 0, col: 17 }, { row: 0, col: 18 },

    { row: 1, col: 0 }, { row: 1, col: 18 },

    { row: 2, col: 0 }, { row: 2, col: 11 }, { row: 2, col: 12 }, { row: 2, col: 13 }, { row: 2, col: 15 }, { row: 2, col: 16 },
    { row: 2, col: 18 }, { row: 2, col: 5 }, { row: 2, col: 6 }, { row: 2, col: 7 }, { row: 2, col: 2 }, { row: 2, col: 3 },

    { row: 3, col: 0 }, { row: 3, col: 18 },

    { row: 4, col: 0 }, { row: 4, col: 18 },

    { row: 5, col: 0 }, { row: 5, col: 18 },

    { row: 6, col: 0 }, { row: 6, col: 18 },

    { row: 8, col: 0 }, { row: 8, col: 18 },

    { row: 9, col: 0 }, { row: 9, col: 18 },

    { row: 10, col: 0 }, { row: 10, col: 18 },

    { row: 11, col: 0 }, { row: 11, col: 18 },

    { row: 12, col: 0 }, { row: 12, col: 18 },

    { row: 13, col: 0 }, { row: 13, col: 18 },

    { row: 14, col: 0 }, { row: 14, col: 18 },

    { row: 15, col: 0 }, { row: 15, col: 18 },

    { row: 16, col: 0 }, { row: 16, col: 18 },

    { row: 17, col: 0 }, { row: 17, col: 18 },

    { row: 18, col: 0 }, { row: 18, col: 18 },

    { row: 19, col: 0 }, { row: 19, col: 1 }, { row: 19, col: 2 }, { row: 19, col: 3 }, { row: 19, col: 4 }, { row: 19, col: 5 },
    { row: 19, col: 6 }, { row: 19, col: 7 }, { row: 19, col: 8 }, { row: 19, col: 9 }, { row: 19, col: 10 }, { row: 19, col: 11 },
    { row: 19, col: 12 }, { row: 19, col: 13 }, { row: 19, col: 14 }, { row: 19, col: 15 }, { row: 19, col: 16 }, { row: 19, col: 17 },
    { row: 19, col: 18 }, { row: 19, col: 18 }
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