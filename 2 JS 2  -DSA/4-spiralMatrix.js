// Read a rectangular matrix in clockwise spiral order.
// Keep four boundaries and move each one inward after a side is visited.
// Time: O(rows * columns); extra space: O(rows * columns) for the result.
function spiralOrder(matrix) {
  if (matrix.length === 0 || matrix[0].length === 0) return [];

  const result = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) result.push(matrix[top][col]);
    top++;

    for (let row = top; row <= bottom; row++) result.push(matrix[row][right]);
    right--;

    if (top <= bottom) {
      for (let col = right; col >= left; col--) result.push(matrix[bottom][col]);
      bottom--;
    }

    if (left <= right) {
      for (let row = bottom; row >= top; row--) result.push(matrix[row][left]);
      left++;
    }
  }

  return result;
}

const square = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(spiralOrder(square)); // [1, 2, 3, 6, 9, 8, 7, 4, 5]
console.log(spiralOrder([[1, 2, 3], [4, 5, 6]])); // [1, 2, 3, 6, 5, 4]
console.log(spiralOrder([])); // []
