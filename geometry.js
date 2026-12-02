const { isEqual } = require("../../../diwali_breaks/deep_equality/function.js");
const r = require("raylib");

// const randomNumberBetween = function (min, max) {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// };

const calculateActualPosition = function (row, col, initialPosition, cellSize) {
  return {
    x: col * cellSize + initialPosition.x,
    y: row * cellSize + initialPosition.y
  }
}

const calculateCellPosition = function (actualPosition, cellSize) {
  const { x, y } = actualPosition;

  const row = Math.floor(y / cellSize);
  const col = Math.floor(x / cellSize);

  return { row, col };
}

const topNeighbour = function (point) {
  return { row: Math.max(0, point.row - 1), col: point.col };
};

const bottomNeighbour = function (point, grid) {
  return { row: Math.min(point.row + 1, grid.length - 1), col: point.col };
};

const leftNeighbour = function (point) {
  return { row: point.row, col: Math.max(0, point.col - 1) };
};

const rightNeighbour = function (point, grid) {
  return { row: point.row, col: Math.min(grid[point.row].length - 1, point.col + 1) };
}

const neighbourByDirection = function (direction) {
  const neighbours = {
    1: topNeighbour,
    2: rightNeighbour,
    3: bottomNeighbour,
    4: leftNeighbour
  }

  return neighbours[direction];
}

const findAllNeighbours = function (point, grid) {
  const neighbours = [];

  const top = topNeighbour(point);
  const bottom = bottomNeighbour(point, grid);
  const left = leftNeighbour(point);
  const right = rightNeighbour(point, grid);

  neighbours.push(top, bottom, left, right);

  return neighbours;
}

const hasObstacle = function (grid, position) {
  return grid[position.row][position.col].isObstacle;
}

const findEmptyNeighbours = function (point, grid) {
  const neighbours = findAllNeighbours(point, grid);

  const emptyNeighbours = [];

  for (const neighbour of neighbours) {
    if (!hasObstacle(grid, neighbour)) emptyNeighbours.push(neighbour);
  }

  return emptyNeighbours;
};

const calculateFindingState = function (pathFindingState, grid, destination) {
  const { cellsToVisit, path } = pathFindingState;
  const currentCell = cellsToVisit.shift();

  if (isEqual(currentCell, destination)) { return pathFindingState; }

  const distanceBtwCells = 1;
  const neighbours = findEmptyNeighbours(currentCell, grid);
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

const initPath = (grid, source) => {
  const initializedPath = grid.map(row => row.map(initRows));

  initializedPath[source.row][source.col].distance = 0;

  return initializedPath;
}

const shortestPath = function (grid, source, destination) {
  const cellsToVisit = [];
  const shortestPath = [];
  const path = initPath(grid, source);

  cellsToVisit.push(source);
  const findingState = { path, cellsToVisit };

  while (findingState.cellsToVisit.length > 0) {
    calculateFindingState(findingState, grid, destination);
  }

  let currentCell = destination;

  while (!isEqual(currentCell, source)) {
    shortestPath.unshift(currentCell);
    currentCell = path[currentCell.row][currentCell.col].previousCell;
  }

  return shortestPath;
}


const calcRandCellPosInRange = function (grid, rowRange, colRange) {
  const position = { row: -1, col: -1 };

  while (true) {
    const rowToDraw = r.GetRandomValue(rowRange.min, rowRange.max);
    const columnToDraw = r.GetRandomValue(colRange.min, colRange.max);

    if (!grid[rowToDraw][columnToDraw].isObstacle) {
      position.row = rowToDraw;
      position.col = columnToDraw;
      return position;
    }
  }
}

module.exports = {
  calculateFindingState,
  findEmptyNeighbours,
  shortestPath,
  calculateActualPosition,
  calculateCellPosition,
  calcRandCellPosInRange,
  neighbourByDirection,
}

function initRows() {
  return {
    distance: Infinity, previousCell: undefined
  };
}
