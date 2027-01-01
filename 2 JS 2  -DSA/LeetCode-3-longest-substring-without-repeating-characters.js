// LeetCode 3 - Longest Substring Without Repeating Characters (Medium)
// https://leetcode.com/problems/longest-substring-without-repeating-characters/
// Expand a window one character at a time.
// If a character repeats, remove characters from the left until it is unique.
// Time O(n) expected, space O(n).
function lengthOfLongestSubstring(s) {
  let seen = new Set();
  let left = 0;
  let longest = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    longest = Math.max(longest, right - left + 1);
  }
  return longest;
}
console.log(lengthOfLongestSubstring("abcabcbb")); // 3
