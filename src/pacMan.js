const r = require("raylib");
const {
  calculateActualPosition,
  calculateCellPosition,
} = require("./geometry");
const {
  isEqual,
} = require("../../../../excercises/diwali_breaks/deep_equality/function");

const createPacMan = function (config) {
  const { initialPosition, size, color, radiusFactor, centerPositionFactor } =
    config;
  const { row, col } = initialPosition;

  const radius = size.width * radiusFactor;
  const actualPosition = calculateActualPosition(row, col, size);
  const centerOfCell = r.Vector2Scale(
    { x: size.width, y: size.height },
    centerPositionFactor,
  );

  return {
    actual: {
      center: r.Vector2Add(actualPosition, centerOfCell),
      radius,
    },
    cells: {
      position: { ...initialPosition },
      size,
    },
    color,
    direction: { x: 1, y: 0 },
    inputDirection: { x: 1, y: 0 },
    shouldMove: true,
    velocity: { ...config.initialVelocity },
  };
};

const drawPacMan = function (pacMan) {
  const { actual, color } = pacMan;
  r.DrawCircleV(actual.center, actual.radius, color);
};

const updateCellPosition = (pacMan) => {
  pacMan.cells.position = calculateCellPosition(
    pacMan.actual.center,
    pacMan.cells.size,
  );
};

const findEdges = (center, radius) => {
  const topLeftEdge = { x: center.x - radius, y: center.y - radius };
  const topRightEdge = { x: center.x + radius, y: center.y - radius };
  const bottomLeftEdge = { x: center.x - radius, y: center.y + radius };
  const bottomRightEdge = { x: center.x + radius, y: center.y + radius };

  return [topLeftEdge, bottomLeftEdge, topRightEdge, bottomRightEdge];
};

const isCenterValid = (center, radius, cellSize, maze) => {
  const edgesToCheck = findEdges(center, radius);

  const cellsPositions = edgesToCheck.map((edge) => {
    return calculateCellPosition(edge, cellSize);
  });

  return cellsPositions.every((position) => {
    return !maze[position.row][position.col].isObstacle;
  });
};

const calculateVelocity = (initialVelocity, direction, dt) => {
  return r.Vector2Scale(r.Vector2Multiply(initialVelocity, direction), dt);
};

const calculateCenter = (pacMan, direction, dt) => {
  const velocity = calculateVelocity(pacMan.velocity, direction, dt);
  const centerToMove = r.Vector2Add(velocity, pacMan.actual.center);

  return centerToMove;
};

const move = (pacMan, maze, dt) => {
  const centerToMove = calculateCenter(pacMan, pacMan.direction, dt);

  if (
    isCenterValid(centerToMove, pacMan.actual.radius, pacMan.cells.size, maze)
  ) {
    pacMan.actual.center = centerToMove;
  }
};

const updatePacMan = (pacMan, maze, dt) => {
  if (r.IsKeyDown(r.KEY_RIGHT)) {
    pacMan.inputDirection = { x: 1, y: 0 };
  }
  if (r.IsKeyDown(r.KEY_UP)) {
    pacMan.inputDirection = { x: 0, y: -1 };
  }
  if (r.IsKeyDown(r.KEY_DOWN)) {
    pacMan.inputDirection = { x: 0, y: 1 };
  }
  if (r.IsKeyDown(r.KEY_LEFT)) {
    pacMan.inputDirection = { x: -1, y: 0 };
  }

  if (!isEqual(pacMan.direction, pacMan.inputDirection)) {
    const centerToMove = calculateCenter(pacMan, pacMan.inputDirection, dt);

    pacMan.direction = isCenterValid(
      centerToMove,
      pacMan.actual.radius,
      pacMan.cells.size,
      maze,
    )
      ? pacMan.inputDirection
      : pacMan.direction;
  }

  if (pacMan.shouldMove) {
    move(pacMan, maze, dt);
  }

  updateCellPosition(pacMan);
};

module.exports = {
  createPacMan,
  updatePacMan,
  drawPacMan,
};
