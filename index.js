const r = require("raylib");
const { createMaze, drawMaze } = require("./src/maze");
const { createBlinky, drawBlinky, updateBlinky } = require("./src/blinky");
const { createPacMan, drawPacMan, updatePacMan } = require("./src/pacMan");
const { drawPinky, createPinky, updatePinky } = require("./src/pinky");

const setup = () => {
  const rows = 32;
  const columns = 29;
  const cellSize = { width: 25, height: 25 };

  const WIDTH = columns * cellSize.width;
  const HEIGHT = rows * cellSize.height;
  const FPS = 120;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "Hunter Assassin");
  r.SetTargetFPS(FPS);

  const screen = {
    width: WIDTH,
    height: HEIGHT,
    fps: FPS,
  };

  const mazeConfig = {
    rows,
    columns,
    cellSize,
    color: { ground: r.BLACK, obstacle: r.BLUE },
  };

  const pacManConfig = {
    initialPosition: { row: 23, col: 14 },
    size: cellSize,
    color: r.YELLOW,
    radiusFactor: 0.3,
    centerPositionFactor: 0.5,
    initialVelocity: { x: 200, y: 200 },
  };

  const blinkyConfig = {
    initialPosition: { row: 15, col: 15 },
    size: cellSize,
    color: r.RED,
    velocity: { x: 100, y: 100 },
  };

  const pinkyConfig = {
    initialPosition: { row: 15, col: 14 },
    size: cellSize,
    color: r.PINK,
    velocity: { x: 200, y: 200 },
  };

  const maze = createMaze(mazeConfig);
  const pacMan = createPacMan(pacManConfig);
  const blinky = createBlinky(blinkyConfig);
  const pinky = createPinky(pinkyConfig);

  const world = {
    screen,
    mazeConfig,
    maze,
    pacMan,
    blinky,
    pinky,
  };

  return world;
};

const update = ({ pacMan, maze, blinky, pinky }) => {
  const dt = r.GetFrameTime();

  updatePacMan(pacMan, maze, dt);
  updateBlinky(blinky, pacMan, maze, dt);
  // updatePinky(pinky, pacMan, maze, dt);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMaze(world.maze);
  drawPacMan(world.pacMan);
  drawBlinky(world.blinky);
  drawPinky(world.pinky);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  setup,
  update,
  draw,
  running,
  teardown,
};
