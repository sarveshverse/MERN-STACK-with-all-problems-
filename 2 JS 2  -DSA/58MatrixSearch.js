// Return the row and column of the first matching value.
function matrixSearch(matrix, target) {
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (matrix[row][col] === target) {
        return [row, col];
      }
    }
  }
  return [-1, -1];
}

console.log(matrixSearch([[1, 2], [3, 4]], 3)); // [1, 0]
