const rows = 21;
const cols = 20;

const points = [..."*".repeat(40)].map((element, r) => {
  const rows = [...' '.repeat(38)];
  return rows.map((value, c) => {
    return { row: r, col: c };
  })
})


const obstaclePoints = points.flatMap((row) => {
  return row.filter((cell) => {
    return cell.row === 0 || cell.row === 39 || cell.col === 0 || cell.col === 37
  })
})
// console.log(points);
console.log(obstaclePoints.slice(60));


// [
//   { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
//   { row: 0, col: 3 }, { row: 0, col: 4 }, { row: 0, col: 5 },
//   { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 0, col: 8 },
//   { row: 0, col: 9 }, { row: 0, col: 10 }, { row: 0, col: 11 },
//   { row: 0, col: 12 }, { row: 0, col: 13 }, { row: 0, col: 14 },
//   { row: 0, col: 15 }, { row: 0, col: 16 }, { row: 0, col: 17 },
//   { row: 0, col: 18 }, { row: 0, col: 19 }, { row: 0, col: 20 },
//   { row: 0, col: 21 }, { row: 0, col: 22 }, { row: 0, col: 23 },
//   { row: 0, col: 24 }, { row: 0, col: 25 }, { row: 0, col: 26 },
//   { row: 0, col: 27 }, { row: 0, col: 28 }, { row: 0, col: 29 },
//   { row: 0, col: 30 }, { row: 0, col: 31 }, { row: 0, col: 32 },
//   { row: 0, col: 33 }, { row: 0, col: 34 }, { row: 0, col: 35 },
//   { row: 0, col: 36 }, { row: 0, col: 37 }, { row: 1, col: 0 },
//   { row: 1, col: 37 }, { row: 2, col: 0 }, { row: 2, col: 37 },
//   { row: 3, col: 0 }, { row: 3, col: 37 }, { row: 4, col: 0 },
//   { row: 4, col: 37 }, { row: 5, col: 0 }, { row: 5, col: 37 },
//   { row: 6, col: 0 }, { row: 6, col: 37 }, { row: 7, col: 0 },
//   { row: 7, col: 37 }, { row: 8, col: 0 }, { row: 8, col: 37 },
//   { row: 9, col: 0 }, { row: 9, col: 37 }, { row: 10, col: 0 },
//   { row: 10, col: 37 }, { row: 11, col: 0 }, { row: 11, col: 37 },
//   { row: 12, col: 0 }, { row: 12, col: 37 }, { row: 13, col: 0 },
//   { row: 13, col: 37 }, { row: 14, col: 0 }, { row: 14, col: 37 },
//   { row: 15, col: 0 }, { row: 15, col: 37 }, { row: 16, col: 0 },
//   { row: 16, col: 37 }, { row: 17, col: 0 }, { row: 17, col: 37 },
//   { row: 18, col: 0 }, { row: 18, col: 37 }, { row: 19, col: 0 },
//   { row: 19, col: 37 }, { row: 20, col: 0 }, { row: 20, col: 37 },
//   { row: 21, col: 0 }, { row: 21, col: 37 }, { row: 22, col: 0 },
//   { row: 22, col: 37 }, { row: 23, col: 0 }, { row: 23, col: 37 },
//   { row: 24, col: 0 }, { row: 24, col: 37 }, { row: 25, col: 0 },
//   { row: 25, col: 37 }, { row: 26, col: 0 }, { row: 26, col: 37 },
//   { row: 27, col: 0 }, { row: 27, col: 37 }, { row: 28, col: 0 },
//   { row: 28, col: 37 }, { row: 29, col: 0 }, { row: 29, col: 37 },
//   { row: 30, col: 0 }, { row: 30, col: 37 }, { row: 31, col: 0 },
//   { row: 31, col: 37 },{ row: 32, col: 0 },  { row: 32, col: 37 },
//   { row: 33, col: 0 },  { row: 33, col: 37 }, { row: 34, col: 0 },
//   { row: 34, col: 37 }, { row: 35, col: 0 },  { row: 35, col: 37 },
//   { row: 36, col: 0 },  { row: 36, col: 37 }, { row: 37, col: 0 },
//   { row: 37, col: 37 }, { row: 38, col: 0 },  { row: 38, col: 37 },
//   { row: 39, col: 0 },  { row: 39, col: 1 },  { row: 39, col: 2 },
//   { row: 39, col: 3 },  { row: 39, col: 4 },  { row: 39, col: 5 },
//   { row: 39, col: 6 },  { row: 39, col: 7 },  { row: 39, col: 8 },
//   { row: 39, col: 9 },  { row: 39, col: 10 }, { row: 39, col: 11 },
//   { row: 39, col: 12 }, { row: 39, col: 13 }, { row: 39, col: 14 },
//   { row: 39, col: 15 }, { row: 39, col: 16 }, { row: 39, col: 17 },
//   { row: 39, col: 18 }, { row: 39, col: 19 }, { row: 39, col: 20 },
//   { row: 39, col: 21 }, { row: 39, col: 22 }, { row: 39, col: 23 },
//   { row: 39, col: 24 }, { row: 39, col: 25 }, { row: 39, col: 26 },
//   { row: 39, col: 27 }, { row: 39, col: 28 }, { row: 39, col: 29 },
//   { row: 39, col: 30 }, { row: 39, col: 31 }, { row: 39, col: 32 },
//   { row: 39, col: 33 }, { row: 39, col: 34 }, { row: 39, col: 35 },
//   { row: 39, col: 36 }, { row: 39, col: 37 }
// ]
