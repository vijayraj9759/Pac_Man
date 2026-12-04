// const rows = 21;
// const cols = 20;

// const points = [..."*".repeat(40)].map((element, r) => {
//   const rows = [...' '.repeat(38)];
//   return rows.map((value, c) => {
//     return { row: r, col: c };
//   })
// })


// const obstaclePoints = points.flatMap((row) => {
//   return row.filter((cell) => {
//     return cell.row === 0 || cell.row === 39 || cell.col === 0 || cell.col === 37
//   })
// })

// console.log(obstaclePoints.slice(60));

const r = require("raylib");

console.log(r.Vector2Scale({ x: 25, y: 25 }, 0.2))