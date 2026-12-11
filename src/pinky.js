const r = require("raylib");
const {
  calculateActualPosition,
  shortestPath,
  calculateCellPosition,
} = require("./geometry");
const {
  isEqual,
} = require("../../../../excercises/diwali_breaks/deep_equality/function");

const createPinky = (config) => {
  const {
    initialPosition: { row, col },
    size,
  } = config;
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
};

const drawPinky = (pinky) => {
  r.DrawRectangleRec(pinky.actual, pinky.color);
};

const calculateVelocity = (velocity, direction, dt) => {
  return r.Vector2Scale(r.Vector2Multiply(velocity, direction), dt);
};

const isPositionValid = ({ cells: { size: cellSize } }, maze, position) => {
  const edges = findEdges(position, cellSize);

  const cellsPositions = edges.map((edge) => {
    return calculateCellPosition(edge, cellSize);
  });

  return cellsPositions.every((position) => {
    return !maze[position.row][position.col].isObstacle;
  });
};

const calculatePosition = (pinky, direction, dt) => {
  const currentPosition = { x: pinky.actual.x, y: pinky.actual.y };

  const velocity = calculateVelocity(pinky.velocity, direction, dt);
  return r.Vector2Add(velocity, currentPosition);
};

const updatePosition = (pinky, destination, maze, dt) => {
  const cellSize = pinky.cells.size;
  let position = calculatePosition(pinky, pinky.direction, dt);

  if (!isPositionValid(pinky, maze, position)) {
    position = calculateActualPosition(
      destination.row,
      destination.col,
      cellSize,
    );
  }

  pinky.actual.x = position.x;
  pinky.actual.y = position.y;
};

const updateCellPosition = (pinky) => {
  const position = { x: pinky.actual.x, y: pinky.actual.y };
  pinky.cells.position = calculateCellPosition(position, pinky.cells.size);
};

const findEdges = (position, cellSize) => {
  const boundaryWidth = 1;

  const topLeftEdge = {
    x: position.x,
    y: position.y,
  };
  const topRightEdge = {
    x: position.x + cellSize.width - boundaryWidth,
    y: position.y,
  };
  const bottomLeftEdge = {
    x: position.x,
    y: position.y + cellSize.height - boundaryWidth,
  };
  const bottomRightEdge = {
    x: position.x + cellSize.width - boundaryWidth,
    y: position.y + cellSize.height - boundaryWidth,
  };

  return [topLeftEdge, topRightEdge, bottomLeftEdge, bottomRightEdge];
};

const calculateDirection = (pinky, destination, maze, dt) => {
  const updatedDirection = {
    x: Math.sign(destination.col - pinky.cells.position.col),
    y: Math.sign(destination.row - pinky.cells.position.row),
  };

  if (isEqual(updatedDirection, pinky.direction)) {
    return pinky.direction;
  }

  const updatedPosition = calculatePosition(pinky, updatedDirection, dt);
  const result = isPositionValid(pinky, maze, updatedPosition);

  return result ? updatedDirection : pinky.direction;
};

const calculateDestination = (cellPosition, direction) => {
  const distanceFromPacMan = r.Vector2Scale(direction, 4);

  return r.Vector2Add(distanceFromPacMan, {
    x: cellPosition.row,
    y: cellPosition.col,
  });
};

const updatePinky = (pinky, pacMan, maze, dt) => {
  const {
    cells: { position: pinkyCellPosition },
  } = pinky;
  const {
    cells: { position: pacManCellPosition },
  } = pacMan;

  const destinationCellPosition = calculateDestination(
    pacManCellPosition,
    pacMan.direction,
  );
  console.log(destinationCellPosition);

  const path = shortestPath(maze, pinkyCellPosition, {
    row: destinationCellPosition.x,
    col: destinationCellPosition.y,
  });
  const destination = path.shift();

  pinky.direction = calculateDirection(pinky, destination, maze, dt);

  updatePosition(pinky, destination, maze, dt);
  updateCellPosition(pinky);
};

module.exports = {
  createPinky,
  drawPinky,
  updatePinky,
};
