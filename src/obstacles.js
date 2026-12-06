const r = require("raylib");

const getObstaclesPositions = () => {
  return [
    { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
    { row: 0, col: 3 }, { row: 0, col: 4 }, { row: 0, col: 5 },
    { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 0, col: 8 },
    { row: 0, col: 9 }, { row: 0, col: 10 }, { row: 0, col: 11 },
    { row: 0, col: 12 }, { row: 0, col: 13 }, { row: 0, col: 14 },
    { row: 0, col: 15 }, { row: 0, col: 16 }, { row: 0, col: 17 },
    { row: 0, col: 18 }, { row: 0, col: 19 }, { row: 0, col: 20 },
    { row: 0, col: 21 }, { row: 0, col: 22 }, { row: 0, col: 23 },
    { row: 0, col: 24 }, { row: 0, col: 25 }, { row: 0, col: 26 },
    { row: 0, col: 27 }, { row: 0, col: 28 },

    { row: 1, col: 0 }, { row: 1, col: 14 }, { row: 1, col: 28 },

    { row: 2, col: 0 }, { row: 2, col: 14 }, { row: 2, col: 28 },

    { row: 3, col: 0 }, { row: 3, col: 3 }, { row: 3, col: 4 }, { row: 3, col: 5 },
    { row: 3, col: 8 }, { row: 3, col: 9 }, { row: 3, col: 10 }, { row: 3, col: 11 },
    { row: 3, col: 14 },
    { row: 3, col: 17 }, { row: 3, col: 18 }, { row: 3, col: 19 }, { row: 3, col: 20 },
    { row: 3, col: 23 }, { row: 3, col: 24 }, { row: 3, col: 25 }, { row: 3, col: 28 },

    { row: 4, col: 0 }, { row: 4, col: 3 }, { row: 4, col: 4 }, { row: 4, col: 5 },
    { row: 4, col: 8 }, { row: 4, col: 9 }, { row: 4, col: 10 }, { row: 4, col: 11 },
    { row: 4, col: 14 },
    { row: 4, col: 17 }, { row: 4, col: 18 }, { row: 4, col: 19 }, { row: 4, col: 20 },
    { row: 4, col: 23 }, { row: 4, col: 24 }, { row: 4, col: 25 }, { row: 4, col: 28 },

    { row: 5, col: 0 }, { row: 5, col: 28 },

    { row: 6, col: 0 }, { row: 6, col: 28 },

    { row: 7, col: 0 }, { row: 7, col: 3 }, { row: 7, col: 4 }, { row: 7, col: 5 }, { row: 7, col: 8 },
    { row: 7, col: 11 }, { row: 7, col: 12 }, { row: 7, col: 13 }, { row: 7, col: 14 }, { row: 7, col: 15 },
    { row: 7, col: 16 }, { row: 7, col: 17 },
    { row: 7, col: 20 }, { row: 7, col: 23 }, { row: 7, col: 24 }, { row: 7, col: 25 }, { row: 7, col: 28 },

    { row: 8, col: 0 }, { row: 8, col: 8 }, { row: 8, col: 20 }, { row: 8, col: 14 }, { row: 8, col: 28 },

    { row: 9, col: 0 }, { row: 9, col: 8 }, { row: 9, col: 20 }, { row: 9, col: 14 }, { row: 9, col: 28 },

    { row: 10, col: 0 }, { row: 10, col: 1 }, { row: 10, col: 2 }, { row: 10, col: 3 }, { row: 10, col: 4 }, { row: 10, col: 5 },
    { row: 10, col: 8 }, { row: 10, col: 9 }, { row: 10, col: 10 }, { row: 10, col: 11 }, { row: 10, col: 14 },
    { row: 10, col: 17 }, { row: 10, col: 18 }, { row: 10, col: 19 }, { row: 10, col: 20 },
    { row: 10, col: 23 }, { row: 10, col: 24 }, { row: 10, col: 25 }, { row: 10, col: 26 }, { row: 10, col: 27 }, { row: 10, col: 28 },

    { row: 11, col: 5 }, { row: 11, col: 8 }, { row: 11, col: 20 }, { row: 11, col: 23 },

    { row: 12, col: 5 }, { row: 12, col: 8 }, { row: 12, col: 20 }, { row: 12, col: 23 },

    { row: 13, col: 0 }, { row: 13, col: 1 }, { row: 13, col: 2 }, { row: 13, col: 3 }, { row: 13, col: 4 }, { row: 13, col: 5 },
    { row: 13, col: 8 },
    { row: 13, col: 11 }, { row: 13, col: 12 }, { row: 13, col: 16 }, { row: 13, col: 17 },
    { row: 13, col: 25 },
    { row: 13, col: 23 }, { row: 13, col: 24 }, { row: 13, col: 20 }, { row: 13, col: 26 }, { row: 13, col: 27 }, { row: 13, col: 28 },

    { row: 14, col: 11 }, { row: 14, col: 17 },
    { row: 15, col: 11 }, { row: 15, col: 17 },

    { row: 16, col: 0 }, { row: 16, col: 1 }, { row: 16, col: 2 }, { row: 16, col: 3 }, { row: 16, col: 4 }, { row: 16, col: 5 },
    { row: 16, col: 8 },
    { row: 16, col: 11 }, { row: 16, col: 12 }, { row: 16, col: 13 }, { row: 16, col: 14 }, { row: 16, col: 15 }, { row: 16, col: 16 }, { row: 16, col: 17 },
    { row: 16, col: 20 },
    { row: 16, col: 23 }, { row: 16, col: 24 }, { row: 16, col: 25 }, { row: 16, col: 26 }, { row: 16, col: 27 }, { row: 16, col: 28 },


    { row: 17, col: 5 }, { row: 17, col: 8 }, { row: 17, col: 20 }, { row: 17, col: 23 },

    { row: 18, col: 5 }, { row: 18, col: 8 }, { row: 18, col: 20 }, { row: 18, col: 23 },

    { row: 19, col: 0 }, { row: 19, col: 1 }, { row: 19, col: 2 }, { row: 19, col: 3 }, { row: 19, col: 4 }, { row: 19, col: 5 },
    { row: 19, col: 8 },
    { row: 19, col: 11 }, { row: 19, col: 12 }, { row: 19, col: 13 }, { row: 19, col: 14 }, { row: 19, col: 15 }, { row: 19, col: 16 }, { row: 19, col: 17 },
    { row: 19, col: 20 },
    { row: 19, col: 23 }, { row: 19, col: 24 }, { row: 19, col: 25 }, { row: 19, col: 26 }, { row: 19, col: 27 }, { row: 19, col: 28 },

    { row: 20, col: 0 }, { row: 20, col: 14 }, { row: 20, col: 28 },

    { row: 21, col: 0 }, { row: 21, col: 14 }, { row: 21, col: 28 },

    { row: 22, col: 0 },
    { row: 22, col: 3 }, { row: 22, col: 4 }, { row: 22, col: 5 },
    { row: 22, col: 8 }, { row: 22, col: 9 }, { row: 22, col: 10 }, { row: 22, col: 11 },
    { row: 22, col: 14 },
    { row: 22, col: 17 }, { row: 22, col: 18 }, { row: 22, col: 19 }, { row: 22, col: 20 },
    { row: 22, col: 23 }, { row: 22, col: 24 }, { row: 22, col: 25 },
    { row: 22, col: 28 },

    { row: 23, col: 0 }, { row: 23, col: 5 }, { row: 23, col: 23 }, { row: 23, col: 28 },

    { row: 24, col: 0 }, { row: 24, col: 5 }, { row: 24, col: 23 }, { row: 24, col: 28 },

    { row: 25, col: 0 }, { row: 25, col: 1 }, { row: 25, col: 2 },
    { row: 25, col: 5 }, { row: 25, col: 8 },
    { row: 25, col: 11 }, { row: 25, col: 12 }, { row: 25, col: 13 }, { row: 25, col: 14 }, { row: 25, col: 15 }, { row: 25, col: 16 }, { row: 25, col: 17 },
    { row: 25, col: 20 }, { row: 25, col: 23 },
    { row: 25, col: 26 }, { row: 25, col: 27 }, { row: 25, col: 28 },

    { row: 26, col: 0 }, { row: 26, col: 8 }, { row: 26, col: 20 }, { row: 26, col: 14 }, { row: 26, col: 28 },
    { row: 27, col: 0 }, { row: 27, col: 8 }, { row: 27, col: 20 }, { row: 27, col: 14 }, { row: 27, col: 28 },

    { row: 28, col: 0 },
    { row: 28, col: 3 }, { row: 28, col: 4 }, { row: 28, col: 5 }, { row: 28, col: 6 }, { row: 28, col: 7 }, { row: 28, col: 8 }, { row: 28, col: 9 }, { row: 28, col: 10 }, { row: 28, col: 11 },
    { row: 28, col: 14 },
    { row: 28, col: 17 }, { row: 28, col: 18 }, { row: 28, col: 19 }, { row: 28, col: 20 }, { row: 28, col: 21 }, { row: 28, col: 22 }, { row: 28, col: 23 }, { row: 28, col: 24 }, { row: 28, col: 25 },
    { row: 28, col: 28 },

    { row: 29, col: 0 }, { row: 29, col: 28 },

    { row: 30, col: 0 }, { row: 30, col: 28 },

    { row: 31, col: 0 }, { row: 31, col: 1 }, { row: 31, col: 2 },
    { row: 31, col: 3 }, { row: 31, col: 4 }, { row: 31, col: 5 },
    { row: 31, col: 6 }, { row: 31, col: 7 }, { row: 31, col: 8 },
    { row: 31, col: 9 }, { row: 31, col: 10 }, { row: 31, col: 11 },
    { row: 31, col: 12 }, { row: 31, col: 13 }, { row: 31, col: 14 },
    { row: 31, col: 15 }, { row: 31, col: 16 }, { row: 31, col: 17 },
    { row: 31, col: 18 }, { row: 31, col: 19 }, { row: 31, col: 20 },
    { row: 31, col: 21 }, { row: 31, col: 22 }, { row: 31, col: 23 },
    { row: 31, col: 24 }, { row: 31, col: 25 }, { row: 31, col: 26 },
    { row: 31, col: 27 }, { row: 31, col: 28 }
  ]

}

const markObstacles = (positions, grid, color) => {
  positions.map((position) => {
    const cell = grid[position.row][position.col];
    cell.isObstacle = true;
    cell.color = color;
  })

  return grid;
}

module.exports = {
  getObstaclesPositions,
  markObstacles
}