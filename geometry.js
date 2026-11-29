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
  const topRow = Math.max(0, point.row - 1);
  const bottomRow = Math.min(point.row + 1, grid.length - 1);

  const leftColumn = Math.max(0, point.col - 1);
  const rightColumn = Math.min(grid[0].length - 1, point.col + 1);

  const neighbours = [];
  if (!grid[topRow][point.col].isObstacle) { neighbours.push({ row: topRow, col: point.col }) };
  if (!grid[bottomRow][point.col].isObstacle) { neighbours.push({ row: bottomRow, col: point.col }) };
  if (!grid[point.row][leftColumn].isObstacle) { neighbours.push({ row: point.row, col: leftColumn }) };
  if (!grid[point.row][rightColumn].isObstacle) { neighbours.push({ row: point.row, col: rightColumn }) };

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
  const distanceFromSrc = path[currentCell.row][currentCell.col].distance + distanceBtwCells;

  for (const neighbour of neighbours) {
    if (path[neighbour.row][neighbour.col].distance > distanceFromSrc) {
      path[neighbour.row][neighbour.col].distance = distanceFromSrc;
      path[neighbour.row][neighbour.col].previousCell = currentCell;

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

  path[source.row][source.col].distance = 0;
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
    currentCell = path[currentCell.row][currentCell.col].previousCell;
  }

  return shortestPath;
}

const calculateCellPosition = function (actualPosition, cellSize) {
  const { x, y } = actualPosition;
  const row = Math.floor(y / cellSize);
  const col = Math.floor(x / cellSize);

  return { row, col };
}

const calcRandCellPosInRange = function (grid, rowRange, colRange) {
  const position = { row: -1, col: -1 };

  while (true) {
    const rowToDraw = randomNumberBetween(rowRange.min, rowRange.max);
    const columnToDraw = randomNumberBetween(colRange.min, colRange.max);

    if (!grid[rowToDraw][columnToDraw].isObstacle) {
      position.row = rowToDraw;
      position.col = columnToDraw;
      return position;
    }
  }
}

module.exports = {
  randomNumberBetween,
  calculateFindingState,
  findNeighbours,
  shortestPath,
  initializePath,
  calculateActualPosition,
  calculateCellPosition,
  calcRandCellPosInRange,
}