// Problem: calculate matrix column sums.
function columnSum(matrix) {
  let result = [];
  for (let col = 0; col < matrix[0].length; col++) {
    let sum = 0;
    for (let row = 0; row < matrix.length; row++) {
      sum += matrix[row][col];
    }
    result.push(sum);
  }
  return result;
}
console.log(columnSum([[1, 2], [3, 4]])); // [4, 6]
