// Add the numbers in each row separately.
function rowSums(matrix) {
  let result = [];
  for (let i = 0; i < matrix.length; i++) {
    let sum = 0;
    for (let j = 0; j < matrix[i].length; j++) {
      sum += matrix[i][j];
    }
    result.push(sum);
  }
  return result;
}

console.log(rowSums([[1, 2], [3, 4]])); // [3, 7]
