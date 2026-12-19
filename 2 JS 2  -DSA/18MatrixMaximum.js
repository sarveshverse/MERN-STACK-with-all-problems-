// Find the largest number in a non-empty 2D array.
function matrixMaximum(matrix) {
  let largest = matrix[0][0];
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > largest) {
        largest = matrix[i][j];
      }
    }
  }
  return largest;
}

console.log(matrixMaximum([[2, 8], [5, 3]])); // 8
