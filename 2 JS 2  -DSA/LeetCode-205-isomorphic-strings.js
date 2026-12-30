// LeetCode 205 - Isomorphic Strings (Easy)
// https://leetcode.com/problems/isomorphic-strings/
// Each character must map to exactly one character in the other string.
// Check both directions to prevent two letters sharing a mapping.
// Time O(n), extra space O(k) for k distinct characters.
function isIsomorphic(s, t) {
  let forward = new Map();
  let backward = new Map();
  for (let i = 0; i < s.length; i++) {
    if (forward.has(s[i]) && forward.get(s[i]) !== t[i]) return false;
    if (backward.has(t[i]) && backward.get(t[i]) !== s[i]) return false;
    forward.set(s[i], t[i]);
    backward.set(t[i], s[i]);
  }
  return true;
}

console.log(isIsomorphic("egg", "add")); // true
