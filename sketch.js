const r = require("raylib");

const createGround = function () {
  const grid = [];

  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) {
      const cell = {
        isObstacle: Math.random() < 0.2,
      }
      row.push(cell);
    }

    grid.push(row);
  }

  return { grid };
}

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
  const FPS = 60;

  r.InitWindow(WIDTH, HEIGHT, "Hunter Assassin");
  r.SetTargetFPS(FPS);

  const screen = {
    width: WIDTH,
    height: HEIGHT,
    fps: FPS
  }

  const ground = createGround();
  const startingPosition = { x: 0, y: 0 };
  const cellSize = 50;

  const world = {
    screen,
    ground,
    startingPosition,
    cellSize
  }

  return world;
}

function update() {

}

const calculatePosition = function (i, j, startingPosition, cellSize) {
  return {
    x: j * cellSize + startingPosition.x,
    y: i * cellSize + startingPosition.y
  }
}

const drawCell = function (position, size, color) {
  r.DrawRectangle(position.x, position.y, size, size, color);
}

const drawGround = function (ground, startingPosition, cellSize) {
  const { grid } = ground;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      const position = calculatePosition(i, j, startingPosition, cellSize);
      const color = grid[i][j].isObstacle ? r.RED : r.GRAY;

      drawCell(position, cellSize, color);
    }
  }
}

function draw({ ground, startingPosition, cellSize }) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGround(ground, startingPosition, cellSize);

  r.EndDrawing();

}

function running() {
  return !r.WindowShouldClose();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  setup,
  update,
  draw,
  running,
  teardown,
};