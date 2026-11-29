const r = require("raylib");
const { calcRandCellPosInRange, calculateActualPosition, shortestPath } = require("./geometry");

const createMonster = function (grid, { monster: color }, startingPosition, cellSize) {
  const rowRange = { min: 0, max: 1 };
  const colRange = { min: 0, max: 9 };

  const cellPosition = calcRandCellPosInRange(grid, rowRange, colRange);

  const { row, col } = cellPosition;
  const actualPosition = calculateActualPosition(row, col, startingPosition, cellSize);

  const centerDistance = cellSize / 2;
  const radius = cellSize / 3;

  actualPosition.x = actualPosition.x + centerDistance;
  actualPosition.y = actualPosition.y + centerDistance;

  return {
    cellPosition,
    actualPosition,
    radius,
    color
  }
}

const drawMonster = function (monster) {
  const { actualPosition, radius, color } = monster;
  const { x, y } = actualPosition;
  console.log(monster);

  r.DrawCircle(x, y, radius, color);
}

const updateMonster = function (monster, player, { grid }, startingPosition, cellSize) {
  const path = shortestPath(grid, monster.cellPosition, player.cellPosition);

  if (path.length > 0) {
    const [step] = path;
    monster.cellPosition = step;
    if (monster.cellPosition !== undefined) {
      const { row, col } = monster.cellPosition;
      monster.actualPosition = calculateActualPosition(row, col, startingPosition, cellSize);
    }
  }

}

module.exports = {
  createMonster,
  drawMonster,
  updateMonster
}