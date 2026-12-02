const r = require("raylib");
const { createMap, drawMap } = require("./map");
const { createPlayer, drawPlayer, updatePlayer } = require("./player");
const { createMonster, drawMonster, updateMonster } = require("./monster");

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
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
    monster: r.BLACK,
  }

  const startingPosition = { x: 0, y: 0 };  // try to group these two.
  const cellSize = 50;

  const groundConfig = {
    rows: WIDTH / cellSize,
    columns: HEIGHT / cellSize,
    obstaclesRange: { min: 1, max: 4 },
  }

  const ground = createMap(groundConfig, startingPosition, cellSize);
  const player = createPlayer(ground.grid, colorPalatte, startingPosition, cellSize);
  const monster = createMonster(ground.grid, colorPalatte, startingPosition, cellSize);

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

function update({ player, cellSize, monster, ground, startingPosition }) {
  updatePlayer(player, cellSize);
  updateMonster(monster, player, ground, startingPosition, cellSize)
}

function draw({ ground, startingPosition, cellSize, player, monster }) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMap(ground, startingPosition, cellSize);
  drawPlayer(player);
  drawMonster(monster)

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