// A perfect number equals the sum of its positive divisors excluding itself.
// Example: 6 = 1 + 2 + 3.
function isPerfect(number) {
  if (number <= 1) return false;

  let sum = 0;
  for (let i = 1; i < number; i++) {
    if (number % i === 0) {
      sum += i;
    }
  }

  return sum === number;
}

console.log(isPerfect(28)); // true
