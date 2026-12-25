// An identity matrix has 1 on the main diagonal and 0 elsewhere.
function isIdentity(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    if (matrix[i].length !== matrix.length) return false;

    for (let j = 0; j < matrix.length; j++) {
      if (i === j && matrix[i][j] !== 1) return false;
      if (i !== j && matrix[i][j] !== 0) return false;
    }
  }

  return matrix.length > 0;
}

console.log(isIdentity([[1, 0], [0, 1]])); // true
