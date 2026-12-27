// Build a countdown from a non-negative integer to zero.
function countdown(n) {
  if (n === 0) {
    return [0];
  }
  let result = [n];
  return result.concat(countdown(n - 1));
}

console.log(countdown(4)); // [4, 3, 2, 1, 0]
