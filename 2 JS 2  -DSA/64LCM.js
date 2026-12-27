// Find the smallest common multiple of two positive integers.
function lcm(a, b) {
  let number = Math.max(a, b);
  while (number % a !== 0 || number % b !== 0) {
    number++;
  }
  return number;
}

console.log(lcm(4, 6)); // 12
