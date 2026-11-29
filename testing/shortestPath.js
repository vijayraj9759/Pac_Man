const { isEqual } = require("../../../../diwali_breaks/deep_equality/function.js");
const { shortestPath, initializePath, findNeighbours, calculateFindingState } = require("../geometry.js");

const test = function (message, expectedResult, input) {
  const [grid, source, destination] = input;
  const actualResult = shortestPath(grid, source, destination);

  const isPassed = isEqual(expectedResult, actualResult);
  const symbol = isPassed ? "✅" : "❌";

  console.log(`${symbol} - ${message}`);

  if (!isPassed) {
    console.log(`Actual Result - ${actualResult} `);
    console.log(`Expected Result - ${expectedResult} `);
  }
}

const grid = [
  [{ isObstacle: true }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }],
  [{ isObstacle: true }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }]
];

const main = function () {
  console.log(test(
    "function should return the shortest Path between source and destination",
    [
      { x: 0, y: 2 },
    ],
    [grid, { x: 0, y: 1 }, { x: 0, y: 2 }]
  ))
}


main();