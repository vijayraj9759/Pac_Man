const r = require("raylib");
const { createGround, drawGround } = require("./ground");
const { createPlayer, drawPlayer, updatePlayer } = require("./player");
const { createMonster, drawMonster, updateMonster } = require("./monster");

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
  const FPS = 5;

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

  const startingPosition = { x: 0, y: 0 };
  const cellSize = 50;

  const ground = createGround();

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

  drawGround(ground, startingPosition, cellSize);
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