// A Harshad number is divisible by the sum of its digits.
function isHarshad(number) {
  if (number <= 0) {
    return false;
  }
  let original = number;
  let sum = 0;
  while (number > 0) {
    sum += number % 10;
    number = Math.floor(number / 10);
  }
  return original % sum === 0;
}

console.log(isHarshad(18)); // true
