const r = require("raylib");
const { createBlinky, drawBlinky } = require("./src/blinky");
const { createMaze, drawMaze } = require("./src/maze");
const { createPacMan, drawPacMan, updatePacMan } = require("./src/pacMan");

const setup = () => {
  const rows = 32;
  const columns = 29;
  const cellSize = { width: 25, height: 25 };

  const WIDTH = columns * cellSize.width;
  const HEIGHT = rows * cellSize.height;
  const FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "Hunter Assassin");
  r.SetTargetFPS(FPS);

  const screen = {
    width: WIDTH,
    height: HEIGHT,
    fps: FPS
  }

  const mazeConfig = {
    rows,
    columns,
    cellSize,
    color: { ground: r.BLACK, obstacle: r.BLUE }
  }

  const pacManConfig = {
    initialPosition: { row: 23, col: 14 },
    size: cellSize,
    color: r.YELLOW,
    radiusFactor: 0.3,
    centerPositionFactor: 0.5,
    initialVelocity: { x: 250, y: 250 },
  };

  const blinkyConfig = {
    initialPosition: { row: 15, col: 14 },
    size: cellSize,
    color: r.RED,
    initialVelocity: { x: 2, y: 2 }
  }

  const maze = createMaze(mazeConfig);
  const pacMan = createPacMan(pacManConfig);
  const blinky = createBlinky(blinkyConfig);

  const world = {
    screen,
    mazeConfig,
    maze,
    pacMan,
    blinky,
  }

  return world;
}

const update = ({ pacMan, maze, blinky }) => {
  const dt = r.GetFrameTime();

  updatePacMan(pacMan, maze, dt);
}

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMaze(world.maze);
  drawPacMan(world.pacMan);
  drawBlinky(world.blinky);

  r.EndDrawing();
}

const running = () => {
  return !r.WindowShouldClose();
}

const teardown = () => {
  r.CloseWindow();
}

module.exports = {
  setup,
  update,
  draw,
  running,
  teardown,
};