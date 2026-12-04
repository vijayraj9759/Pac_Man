const r = require("raylib");
const { calculateActualPosition } = require("./geometry");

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
  }
};

const drawPacMan = function (pacMan) {
  const { actual, color } = pacMan;
  r.DrawCircleV(actual.center, actual.radius, color);
}

module.exports = {
  createPacMan,
  drawPacMan
}