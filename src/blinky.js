const r = require("raylib");
const { calculateActualPosition, shortestPath } = require("./geometry");

const createBlinky = function (config) {
  const { initialPosition: { row, col }, size } = config;
  const position = calculateActualPosition(row, col, size);

  return {
    actual: {
      x: position.x,
      y: position.y,
      width: size.width,
      height: size.height,
    },
    cells: {
      position: { row, col },
      size,
    },
    color: config.color,
    velocity: config.velocity,
    shouldMove: true,
  };
}

const drawBlinky = function (blinky) {
  r.DrawRectangleRec(blinky.actual, blinky.color);
}

// const updateMonster = function (monster, player, { grid }, cellSize) {
//   const path = shortestPath(grid, monster.cellPosition, player.cellPosition);

//   if (path.length > 0) {
//     const [step] = path;
//     monster.cellPosition = step;

//     const { row, col } = monster.cellPosition;
//     monster.actualPosition = calculateActualPosition(row, col, cellSize);
//   }

// }

module.exports = {
  createBlinky,
  drawBlinky,
}