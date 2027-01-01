// LeetCode 28 - Find the Index of the First Occurrence in a String (Easy)
// https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
// Try each possible starting index and compare characters in order.
// Return the first complete match, or -1 if none exists.
// Time O(n * m), space O(1), where m is the needle length.
function strStr(haystack, needle) {
  for (let i = 0; i <= haystack.length - needle.length; i++) {
    let j = 0;
    while (j < needle.length && haystack[i + j] === needle[j]) {
      j++;
    }
    if (j === needle.length) return i;
  }
  return -1;
}
console.log(strStr("sadbutsad", "sad")); // 0
