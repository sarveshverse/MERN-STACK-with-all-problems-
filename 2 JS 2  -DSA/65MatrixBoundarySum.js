// Add only the outermost elements of a rectangular matrix.
function boundarySum(matrix) {
  let sum = 0;
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (row === 0 || row === matrix.length - 1 ||
          col === 0 || col === matrix[row].length - 1) {
        sum += matrix[row][col];
      }
    }
  }
  return sum;
}

console.log(boundarySum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 40
