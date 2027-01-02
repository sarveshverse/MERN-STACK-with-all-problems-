// LeetCode 48 - Rotate Image (Medium)
// https://leetcode.com/problems/rotate-image/
// Swap across the diagonal, then reverse each row in place.
// This rotates a square matrix 90 degrees clockwise.
// Time O(n*n), extra space O(1).
function rotate(matrix) {
  let n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }
}
let matrix = [[1, 2], [3, 4]];
rotate(matrix);
console.log(matrix); // [[3, 1], [4, 2]]
