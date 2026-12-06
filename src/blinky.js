const r = require("raylib");
const { calculateActualPosition, shortestPath, calculateCellPosition } = require("./geometry");
const { isEqual } = require("../../../../diwali_breaks/deep_equality/function");

const createBlinky = (config) => {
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
    direction: { x: 0, y: 0 },
    previousDirection: { x: 0, y: 0 },
    color: config.color,
    velocity: config.velocity,
    shouldMove: true,
  };
}

const drawBlinky = (blinky) => {
  r.DrawRectangleRec(blinky.actual, blinky.color);
}

const calculateVelocity = (velocity, direction, dt) => {
  return r.Vector2Scale(r.Vector2Multiply(velocity, direction), dt);
}

const isPositionValid = ({ cells: { size: cellSize } }, maze, position) => {
  const edges = findEdges(position, cellSize);

  const cellsPositions = edges.map(edge => {
    return calculateCellPosition(edge, cellSize);
  });

  return cellsPositions.every((position) => {
    return !maze[position.row][position.col].isObstacle;
  });
}

const calculatePosition = (blinky, direction, dt) => {
  const currentPosition = { x: blinky.actual.x, y: blinky.actual.y };

  const velocity = calculateVelocity(blinky.velocity, direction, dt);
  return r.Vector2Add(velocity, currentPosition);
}

const updatePosition = (blinky, maze, dt) => {
  const cellSize = blinky.cells.size;
  let position = calculatePosition(blinky, blinky.direction, dt);

  if (!isPositionValid(blinky, maze, position)) {
    if (isEqual(blinky.direction, { x: 1, y: 0 }) || isEqual(blinky.direction, { x: 0, y: 1 })) {
      const { row, col } = calculateCellPosition(position, cellSize);
      position = calculateActualPosition(row, col, cellSize);
    } else {
      const { row, col } = calculateCellPosition({ x: blinky.actual.x, y: blinky.actual.y }, cellSize);
      position = calculateActualPosition(row, col, cellSize);
    }
  }

  blinky.actual.x = position.x;
  blinky.actual.y = position.y;
}

const updateCellPosition = (blinky) => {
  const position = { x: blinky.actual.x, y: blinky.actual.y };
  blinky.cells.position = calculateCellPosition(position, blinky.cells.size);
}

const findEdges = (position, cellSize) => {
  const boundaryWidth = 1;

  const topLeftEdge = {
    x: position.x,
    y: position.y
  };
  const topRightEdge = {
    x: position.x + cellSize.width - boundaryWidth,
    y: position.y
  };
  const bottomLeftEdge = {
    x: position.x,
    y: position.y + cellSize.height - boundaryWidth
  };
  const bottomRightEdge = {
    x: position.x + cellSize.width - boundaryWidth,
    y: position.y + cellSize.height - boundaryWidth
  };

  return [topLeftEdge, topRightEdge, bottomLeftEdge, bottomRightEdge];
}


const calculateDirection = (blinky, destination, maze, dt) => {
  const updatedDirection = {
    x: Math.sign(destination.col - blinky.cells.position.col),
    y: Math.sign(destination.row - blinky.cells.position.row),
  };

  if (isEqual(updatedDirection, blinky.direction)) return blinky.direction;

  const updatedPosition = calculatePosition(blinky, updatedDirection, dt);

  return isPositionValid(blinky, maze, updatedPosition) ? updatedDirection : blinky.direction;
}

const updateBlinky = (blinky, pacMan, maze, dt) => {
  const { cells: { position: blinkyCellPosition }, } = blinky;
  const { cells: { position: pacManCellPosition }, } = pacMan;

  const path = shortestPath(maze, blinkyCellPosition, pacManCellPosition);
  const destination = path.shift();

  blinky.direction = calculateDirection(blinky, destination, maze, dt);

  updatePosition(blinky, maze, dt);
  updateCellPosition(blinky);
}


module.exports = {
  createBlinky,
  drawBlinky,
  updateBlinky
}