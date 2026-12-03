const rows = 21;
const cols = 20;

const points = [..."*".repeat(21)].map((element, r) => {
  const rows = [...' '.repeat(20)];
  return rows.map((value, c) => {
    return { row: r, col: c };
  })
})


const obstaclePoints = points.flatMap((row) => {
  return row.filter((cell) => {
    return cell.row === 0 || cell.row === 20 || cell.col === 0 || cell.col === 19
  })
})
console.log(points);
console.log(obstaclePoints);
