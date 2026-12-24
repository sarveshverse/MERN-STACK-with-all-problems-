// Multiply using repeated addition (for non-negative integers).
function multiply(a, b) {
  if (b === 0) return 0;
  return a + multiply(a, b - 1);
}

console.log(multiply(4, 3)); // 12
