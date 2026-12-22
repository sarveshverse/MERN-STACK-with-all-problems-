// Count digits by removing the last digit each time.
function countDigits(num) {
  let count = 0;
  do {
    count++;
    num = Math.floor(num / 10);
  } while (num > 0);
  return count;
}
console.log(countDigits(12345)); // 5
