// Problem: check a three-digit Armstrong number.
function isArmstrong(num) {
  let original = num;
  let sum = 0;
  while (num > 0) {
    let digit = num % 10;
    sum += digit * digit * digit;
    num = Math.floor(num / 10);
  }
  return sum === original;
}
console.log(isArmstrong(153)); // true
