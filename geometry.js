const { isEqual } = require("../../../diwali_breaks/deep_equality/function.js");

const randomNumberBetween = function (min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const calculateActualPosition = function (i, j, startingPosition, cellSize) {
  return {
    x: j * cellSize + startingPosition.x,
    y: i * cellSize + startingPosition.y
  }
}

const findNeighbours = function (point, grid) {
  const topRow = Math.max(0, point.x - 1);
  const bottomRow = Math.min(point.x + 1, grid.length - 1);

  const leftColumn = Math.max(0, point.y - 1);
  const rightColumn = Math.min(grid[0].length - 1, point.y + 1);

  const neighbours = [];
  if (!grid[topRow][point.y].isObstacle) { neighbours.push({ x: topRow, y: point.y }) };
  if (!grid[bottomRow][point.y].isObstacle) { neighbours.push({ x: bottomRow, y: point.y }) };
  if (!grid[point.x][leftColumn].isObstacle) { neighbours.push({ x: point.x, y: leftColumn }) };
  if (!grid[point.x][rightColumn].isObstacle) { neighbours.push({ x: point.x, y: rightColumn }) };

  return neighbours;
};

const calculateFindingState = function (pathFindingState, grid, destination) {
  const { cellsToVisit, path } = pathFindingState;
  const currentCell = cellsToVisit.shift();

  if (isEqual(currentCell, destination)) {
    return pathFindingState;
  }

  const distanceBtwCells = 1;
  const neighbours = findNeighbours(currentCell, grid);
  const distanceFromSrc = path[currentCell.x][currentCell.y].distance + distanceBtwCells;

  for (const neighbour of neighbours) {
    if (path[neighbour.x][neighbour.y].distance > distanceFromSrc) {
      path[neighbour.x][neighbour.y].distance = distanceFromSrc;
      path[neighbour.x][neighbour.y].previousCell = currentCell;

      cellsToVisit.push(neighbour);
    }
  }

  return pathFindingState;
}

const initializePath = function (grid, source) {
  const path = [];

  for (let i = 0; i < grid.length; i++) {
    const row = [];
    for (let j = 0; j < grid[0].length; j++) {
      const cell = {
        distance: Infinity,
        previousCell: undefined
      }
      row.push(cell);
    }
    path.push(row);
  }

  path[source.x][source.y].distance = 0;
  return path;
}

const shortestPath = function (grid, source, destination) {
  const path = initializePath(grid, source);
  const cellsToVisit = [];

  cellsToVisit.push(source);
  const findingState = { path, cellsToVisit };

  while (findingState.cellsToVisit.length > 0) {
    calculateFindingState(findingState, grid, destination);
  }

  const shortestPath = [];
  let currentCell = destination;

  while (!isEqual(currentCell, source)) {
    shortestPath.unshift(currentCell);
    currentCell = path[currentCell.x][currentCell.y].previousCell;
  }

  return shortestPath;
}

const calculateCellPosition = function (actualPosition, cellSize) {
  const { x, y } = actualPosition;
  const row = Math.floor(y / cellSize);
  const col = Math.floor(x / cellSize);

  return { row, col };
}

module.exports = {
  randomNumberBetween,
  calculateFindingState,
  findNeighbours,
  shortestPath,
  initializePath,
  calculateActualPosition,
  calculateCellPosition,
}