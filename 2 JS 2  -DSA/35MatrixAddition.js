// Add matching elements of two matrices of equal size.
function addMatrices(a, b) {
  let result = [];
  for (let i = 0; i < a.length; i++) {
    let row = [];
    for (let j = 0; j < a[i].length; j++) {
      row.push(a[i][j] + b[i][j]);
    }
    result.push(row);
  }
  return result;
}
console.log(addMatrices([[1, 2], [3, 4]], [[5, 6], [7, 8]])); // [[6, 8], [10, 12]]
