const { isEqual } = require("../../../../diwali_breaks/deep_equality/function.js");
const { shortestPath, initializePath, findNeighbours } = require("../geometry.js");

const testShortestPathAlgorithm = function (message, expectedResult, input) {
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

const testInitializePathFunction = function (message, expectedResult, input) {
  const [grid, source] = input;
  const actualResult = initializePath(grid, source)

  const isPassed = isEqual(expectedResult, actualResult);
  const symbol = isPassed ? "✅" : "❌";

  console.log(`${symbol} - ${message}`);

  if (!isPassed) {
    console.log(`Actual Result - ${actualResult} `);
    console.log(`Expected Result - ${expectedResult} `);
  }
}

const testFindingNeighboursFunction = function (message, expectedResult, input) {
  const [grid, point] = input;
  const actualResult = findNeighbours(point, grid);

  const isPassed = isEqual(expectedResult, actualResult);
  const symbol = isPassed ? "✅" : "❌";

  console.log(`${symbol} - ${message}`);

  if (!isPassed) {
    console.log(`Actual Result `, actualResult);
    console.log(`Expected Result `, expectedResult);
  }
}


const grid = [
  [{ isObstacle: true }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }],
  [{ isObstacle: true }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: true }, { isObstacle: false }, { isObstacle: false }],
  [{ isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: false }, { isObstacle: true }]
];

const expectedResultOfInitializePath = [
  [
    { distance: Infinity, previousCell: undefined },
    { distance: 0, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined }
  ],
  [
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined }
  ],
  [
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined }
  ],
  [
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined }
  ],
  [
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined },
    { distance: Infinity, previousCell: undefined }
  ]
];

const testingAlgorithm = function () {
  console.log("\n -------------- ShortestPath Algorithm ----------------");
  testShortestPathAlgorithm(
    "function should return the shortest Path between source and destination",
    [
      { row: 0, col: 2 },
    ],
    [grid, { row: 0, col: 1 }, { row: 0, col: 2 }]
  );
  testShortestPathAlgorithm(
    "function should return the empty array when source and destination is same.",
    [
      { row: 0, col: 2 },
    ],
    [grid, { row: 0, col: 1 }, { row: 0, col: 2 }]
  );
}

const testingIntializePath = function () {
  console.log("\n --------------  Initialize Path ----------------");

  testInitializePathFunction(
    "function should return the path array with default values",
    expectedResultOfInitializePath,
    [grid, { row: 0, col: 1 }, { row: 0, col: 2 }]
  );
}

const testingFindNeighbours = function () {
  console.log("\n --------------  Find Neighbours ----------------");

  // testFindingNeighboursFunction(
  //   "function should return the neighbours of the given point",
  //   [
  //     { row: 0, col: 1 },
  //     { row: 2, col: 1 },
  //     { row: 1, col: 2 },
  //   ],
  //   [grid, { x: 1, y: 1 }]
  // );
  // testFindingNeighboursFunction(
  //   "function should return the neighbours of the given point when the point is on the edge",
  //   [
  //     { row: 0, col: 1 },
  //   ],
  //   [grid, { x: 0, y: 0 }]
  // );
  testFindingNeighboursFunction(
    "function should return the neighbours of the given point when the point is on the edge",
    [
      { row: 0, col: 1 },
    ],
    [grid, { x: 0, y: 4 }]
  );
}

const main = function () {
  // testingAlgorithm();
  testingFindNeighbours();
  // testingIntializePath();
}


main();