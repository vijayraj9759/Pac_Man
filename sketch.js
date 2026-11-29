const r = require("raylib");
const { createGround, drawGround } = require("./ground");
const { createPlayer, drawPlayer, updatePlayer } = require("./player");

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
  const FPS = 60;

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
  }

  const startingPosition = { x: 0, y: 0 };
  const cellSize = 50;

  const ground = createGround();

  const player = createPlayer(ground.grid, colorPalatte, startingPosition, cellSize);

  const world = {
    screen,
    ground,
    startingPosition,
    cellSize,
    player
  }

  return world;
}

function update({ player, cellSize }) {
  updatePlayer(player, cellSize);
}

function draw({ ground, startingPosition, cellSize, player }) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGround(ground, startingPosition, cellSize);
  drawPlayer(player);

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