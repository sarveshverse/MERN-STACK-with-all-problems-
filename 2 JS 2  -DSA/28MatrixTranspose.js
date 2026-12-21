// Turn columns into rows in a nonempty rectangular matrix.
function transpose(matrix) {
  let result = [];
  for (let col = 0; col < matrix[0].length; col++) {
    let row = [];
    for (let i = 0; i < matrix.length; i++) {
      row.push(matrix[i][col]);
    }
    result.push(row);
  }
  return result;
}
console.log(transpose([[1, 2, 3], [4, 5, 6]])); // [[1, 4], [2, 5], [3, 6]]
