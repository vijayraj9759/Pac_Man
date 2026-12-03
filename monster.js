const r = require("raylib");
const { calcRandCellPosInRange, calculateActualPosition, shortestPath } = require("./geometry");

const createMonster = function (grid, { monster: color }, startingPosition, cellSize) {
  const rowRange = { min: 0, max: 1 };
  const colRange = { min: 0, max: 9 };

  const cellPosition = calcRandCellPosInRange(grid, rowRange, colRange);

  const { row, col } = cellPosition;
  const actualPosition = calculateActualPosition(row, col, startingPosition, cellSize);

  return {
    cellPosition,
    actualPosition,
    size: { width: cellSize.width, height: cellSize.height },
    color
  }
}

const drawMonster = function (monster) {
  const { actualPosition, size, color } = monster;
  const { x, y } = actualPosition;
  const { width, height } = size;

  r.DrawRectangle(x, y, width, height, color);
}

const updateMonster = function (monster, player, { grid }, startingPosition, cellSize) {
  const path = shortestPath(grid, monster.cellPosition, player.cellPosition);

  if (path.length > 0) {
    const [step] = path;
    monster.cellPosition = step;

    const { row, col } = monster.cellPosition;
    monster.actualPosition = calculateActualPosition(row, col, startingPosition, cellSize);
  }

}

module.exports = {
  createMonster,
  drawMonster,
  updateMonster
}