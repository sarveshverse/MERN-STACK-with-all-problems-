// LeetCode 13 - Roman to Integer (Easy)
// https://leetcode.com/problems/roman-to-integer/
// Add each symbol unless it is smaller than the next symbol.
// In that case subtract it, as in IV.
// Time O(n), extra space O(1).
function romanToInt(s) {
  let values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    if (i + 1 < s.length && values[s[i]] < values[s[i + 1]]) {
      total -= values[s[i]];
    } else {
      total += values[s[i]];
    }
  }
  return total;
}

console.log(romanToInt("XIV")); // 14
