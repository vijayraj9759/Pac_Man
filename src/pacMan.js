const r = require("raylib");
const { calculateActualPosition, calculateCellPosition } = require("./geometry");

const createPacMan = function (config) {
  const { initialPosition, size, color, radiusFactor, centerPositionFactor } = config;
  const { row, col } = initialPosition;

  const radius = size.width * radiusFactor;
  const centerOfCell = r.Vector2Scale({ x: size.width, y: size.height }, centerPositionFactor);
  const actualPosition = calculateActualPosition(row, col, size);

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
    direction: { x: 0, y: 0 },
    shouldMove: false,
    initialVelocity: config.initialVelocity,
    velocity: { x: 0, y: 0 },
  }
};

const drawPacMan = function (pacMan) {
  const { actual, color } = pacMan;
  r.DrawCircleV(actual.center, actual.radius, color);
}

const updateCellPosition = (pacMan) => {
  pacMan.cells.position = calculateCellPosition(pacMan.actual.center, pacMan.cells.size);
}

const isCenterValid = (center, radius, cellSize, maze) => {
  const topLeftEdge = { x: center.x - radius, y: center.y - radius };
  const bottomLeftEdge = { x: center.x - radius, y: center.y + radius };
  const topRightEdge = { x: center.x + radius, y: center.y - radius };
  const bottomRightEdge = { x: center.x + radius, y: center.y + radius };

  const edgesToCheck = [topLeftEdge, bottomLeftEdge, topRightEdge, bottomRightEdge];

  const cellsPositions = edgesToCheck.map(edge => {
    return calculateCellPosition(edge, cellSize);
  })

  return cellsPositions.every((position) => {
    return !maze[position.row][position.col].isObstacle
  });
}

const calculateVelocity = (initialVelocity, direction, dt) => {
  return r.Vector2Scale(r.Vector2Multiply(initialVelocity, direction), dt);
}

const move = (pacMan, maze, dt) => {
  const { actual: actualPosition, cells: cellPosition } = pacMan;
  const { size: cellSize } = cellPosition;

  pacMan.velocity = calculateVelocity(pacMan.initialVelocity, pacMan.direction, dt);
  const centerToMove = r.Vector2Add(pacMan.velocity, actualPosition.center);

  if (isCenterValid(centerToMove, actualPosition.radius, cellSize, maze)) {
    actualPosition.center = centerToMove;
  }

  pacMan.shouldMove = false;
}

const updatePacMan = (pacMan, maze, dt) => {
  if (r.IsKeyDown(r.KEY_RIGHT)) {
    pacMan.direction = { x: 1, y: 0 };
    pacMan.shouldMove = true;
  }
  if (r.IsKeyDown(r.KEY_UP)) {
    pacMan.direction = { x: 0, y: -1 };
    pacMan.shouldMove = true;
  }
  if (r.IsKeyDown(r.KEY_DOWN)) {
    pacMan.direction = { x: 0, y: 1 };
    pacMan.shouldMove = true;
  }
  if (r.IsKeyDown(r.KEY_LEFT)) {
    pacMan.direction = { x: -1, y: 0 };
    pacMan.shouldMove = true;
  }

  if (pacMan.shouldMove) {
    move(pacMan, maze, dt);
  }

  updateCellPosition(pacMan);
}

module.exports = {
  createPacMan,
  updatePacMan,
  drawPacMan
}

