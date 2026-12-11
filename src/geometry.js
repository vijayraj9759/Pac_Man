const {
  isEqual,
} = require("../../../../excercises/diwali_breaks/deep_equality/function");

const calculateActualPosition = (row, col, cellSize) => {
  return {
    x: col * cellSize.width,
    y: row * cellSize.height,
  };
};

const calculateCellPosition = (actualPosition, cellSize) => {
  const { x, y } = actualPosition;

  const row = Math.floor(y / cellSize.height);
  const col = Math.floor(x / cellSize.width);

  return { row, col };
};

const topNeighbour = (point) => {
  return { row: Math.max(0, point.row - 1), col: point.col };
};

const bottomNeighbour = (point, grid) => {
  return { row: Math.min(point.row + 1, grid.length - 1), col: point.col };
};

const leftNeighbour = (point) => {
  return { row: point.row, col: Math.max(0, point.col - 1) };
};

const rightNeighbour = (point, grid) => {
  return {
    row: point.row,
    col: Math.min(grid[point.row].length - 1, point.col + 1),
  };
};

const neighbourByDirection = (direction) => {
  const neighbours = {
    1: topNeighbour,
    2: rightNeighbour,
    3: bottomNeighbour,
    4: leftNeighbour,
  };

  return neighbours[direction];
};

const findAllNeighbours = (point, grid) => {
  const neighbours = [];

  const top = topNeighbour(point);
  const bottom = bottomNeighbour(point, grid);
  const left = leftNeighbour(point);
  const right = rightNeighbour(point, grid);

  neighbours.push(top, bottom, left, right);

  return neighbours;
};

const findEmptyNeighbours = (point, grid) => {
  const neighbours = findAllNeighbours(point, grid);

  const emptyNeighbours = neighbours.filter((cell) => {
    return !grid[cell.row][cell.col].isObstacle;
  });

  return emptyNeighbours;
};

const initPath = (grid, source) => {
  const initializedPath = grid.map((row) =>
    row.map(() => ({ distance: Infinity, previousCell: undefined })),
  );

  initializedPath[source.row][source.col].distance = 0;

  return initializedPath;
};

const calculateFindingState = (pathFindingState, grid, destination) => {
  const { cellsToVisit, path } = pathFindingState;
  const currentCell = cellsToVisit.shift();

  if (isEqual(currentCell, destination)) {
    return pathFindingState;
  }

  const distanceBtwCells = 1;
  const neighbours = findEmptyNeighbours(currentCell, grid);
  const distanceFromSrc =
    path[currentCell.row][currentCell.col].distance + distanceBtwCells;

  for (const neighbour of neighbours) {
    if (path[neighbour.row][neighbour.col].distance > distanceFromSrc) {
      path[neighbour.row][neighbour.col].distance = distanceFromSrc;
      path[neighbour.row][neighbour.col].previousCell = currentCell;

      cellsToVisit.push(neighbour);
    }
  }

  return pathFindingState;
};

const shortestPath = (grid, source, destination) => {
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
};

module.exports = {
  calculateActualPosition,
  calculateCellPosition,
  findEmptyNeighbours,
  neighbourByDirection,
  calculateFindingState,
  shortestPath,
};
