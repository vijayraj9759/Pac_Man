const r = require("raylib");

const randomNumberBetween = function (min, max) {
  return Math.floor(Math.random() * max + min);
};

const findNextObstacle = function (grid, currObstacle) {
  const up = 1;
  const right = 2;
  const down = 3;
  const left = 4;

  const direction = randomNumberBetween(1, 4);
  const position = { x: -1, y: -1 };

  switch (direction) {
    case up:
      position.x = Math.max(0, currObstacle.x - 1);
      position.y = currObstacle.y;
      break;

    case right:
      position.x = currObstacle.x
      position.y = Math.min(grid[0].length - 1, currObstacle.y + 1);
      break;

    case down:
      position.x = Math.min(currObstacle.x + 1, grid.length - 1);
      position.y = currObstacle.y;
      break;

    case left:
      position.x = currObstacle.x;
      position.y = Math.max(0, currObstacle.y - 1);
      break;
  }

  return position;
}

const addObstacles = function (grid, currPosition, noOfObstacles) {
  let obstacleToAdd = currPosition;

  for (let i = 0; i <= noOfObstacles; i++) {
    grid[obstacleToAdd.x][obstacleToAdd.y].isObstacle = true;

    obstacleToAdd = findNextObstacle(grid, obstacleToAdd);
  }

  return grid;
}

const createGround = function () {
  const grid = [];

  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) {
      const cell = {
        isObstacle: false,
      }
      row.push(cell);
    }

    grid.push(row);
  }

  const randomPoints = [{ x: 0, y: 0 }, { x: 5, y: 5 }, { x: 8, y: 1 }, { x: 9, y: 9 }, { x: 3, y: 6 }, { x: 2, y: 9 }];

  for (const point of randomPoints) {
    const noOfObstacles = randomNumberBetween(1, 8);
    addObstacles(grid, point, noOfObstacles);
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