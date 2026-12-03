const r = require("raylib");
const { createMap, drawMap } = require("./maze");
const { createPlayer, drawPlayer, updatePlayer } = require("./player");
const { createMonster, drawMonster, updateMonster } = require("./monster");

const setup = () => {
  const rows = 40;
  const columns = 38;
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

  const colorPalatte = {
    player: r.YELLOW,
    monster: r.RED,
  }

  const startingPosition = { x: 0, y: 0 };  // try to group these two.

  const mazeConfig = {
    rows,
    columns,
    cellSize,
    startingPosition,
    obstaclesRange: { min: 1, max: 4 },
  }

  const ground = createMap(mazeConfig, startingPosition, cellSize);
  const player = createPlayer(ground.grid, colorPalatte, startingPosition, cellSize);
  const monster = createMonster(ground.grid, colorPalatte, startingPosition, cellSize);
  console.log(ground.grid);

  const world = {
    screen,
    ground,
    startingPosition,
    cellSize,
    player,
    monster
  }

  return world;
}

const update = ({ player, cellSize, monster, ground, startingPosition }) => {
  updatePlayer(player, cellSize);
  updateMonster(monster, player, ground, startingPosition, cellSize)
}

const draw = ({ ground, startingPosition, cellSize, player, monster }) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMap(ground, cellSize);
  drawPlayer(player);
  drawMonster(monster)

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