// Calculate base raised to a non-negative integer power.
function power(base, exponent) {
  if (exponent === 0) {
    return 1; // Base case.
  }
  return base * power(base, exponent - 1);
}

console.log(power(2, 3)); // 8
