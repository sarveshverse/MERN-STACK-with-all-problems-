// LeetCode 58 - Length of Last Word (Easy)
// https://leetcode.com/problems/length-of-last-word/
// Skip trailing spaces, then count letters until the next space.
// Time O(n), space O(1).
function lengthOfLastWord(s) {
  let i = s.length - 1;
  let count = 0;
  while (i >= 0 && s[i] === " ") i--;
  while (i >= 0 && s[i] !== " ") {
    count++;
    i--;
  }
  return count;
}
console.log(lengthOfLastWord("Hello World  ")); // 5
