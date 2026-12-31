// LeetCode 202 - Happy Number (Easy)
// https://leetcode.com/problems/happy-number/
// Replace the number with the sum of its squared digits.
// A repeated number means we are stuck in a cycle.
// For 32-bit positive integers, time O(log n) and space O(1):
// after the first digit scan, all subsequent values are bounded.
function isHappy(n) {
  let seen = new Set();
  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    let sum = 0;
    while (n > 0) {
      let digit = n % 10;
      sum += digit * digit;
      n = Math.floor(n / 10);
    }
    n = sum;
  }
  return n === 1;
}
console.log(isHappy(19)); // true
