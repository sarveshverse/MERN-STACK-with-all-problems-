// LeetCode 73 - Set Matrix Zeroes (Medium)
// https://leetcode.com/problems/set-matrix-zeroes/
// First record which rows and columns contain original zeros.
// Then set cells in those rows or columns to zero.
// Time O(rows * cols), extra space O(rows + cols).
function setZeroes(matrix) {
  let rows = new Set();
  let cols = new Set();
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 0) {
        rows.add(i);
        cols.add(j);
      }
    }
  }
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (rows.has(i) || cols.has(j)) matrix[i][j] = 0;
    }
  }
}
let matrix = [[1, 1, 1], [1, 0, 1], [1, 1, 1]];
setZeroes(matrix);
console.log(matrix); // [[1,0,1],[0,0,0],[1,0,1]]
