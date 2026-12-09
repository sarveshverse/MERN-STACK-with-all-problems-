let x = 100000;

// Count digits using recursion + ternary
function countDigits(n) {
  return n === 0 ? 0 : 1 + countDigits(Math.floor(n / 10));
}

// Sum digits using recursion + ternary
function sumDigits(n) {
  return n === 0 ? 0 : (n % 10) + sumDigits(Math.floor(n / 10));
}

console.log("Number of digits:", countDigits(x));
console.log("Sum of digits:", sumDigits(x));