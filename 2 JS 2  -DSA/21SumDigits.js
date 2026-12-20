// Add the digits of a non-negative integer.
function sumDigits(num) {
  let sum = 0;
  while (num > 0) {
    sum += num % 10; // Get the last digit.
    num = Math.floor(num / 10); // Remove the last digit.
  }
  return sum;
}

console.log(sumDigits(1234)); // 10
