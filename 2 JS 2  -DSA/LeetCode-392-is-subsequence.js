// LeetCode 392 - Is Subsequence (Easy)
// https://leetcode.com/problems/is-subsequence/
// Walk through t and match the next required character of s.
// All characters of s must match in order.
// Time O(n), where n is t.length; space O(1).
function isSubsequence(s, t) {
  let index = 0;
  for (let i = 0; i < t.length && index < s.length; i++) {
    if (s[index] === t[i]) index++;
  }
  return index === s.length;
}
console.log(isSubsequence("ace", "abcde")); // true
