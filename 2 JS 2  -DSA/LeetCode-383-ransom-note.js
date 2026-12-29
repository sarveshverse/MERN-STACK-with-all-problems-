// LeetCode 383 - Ransom Note (Easy)
// https://leetcode.com/problems/ransom-note/
// Count available letters in magazine, then use one for each note letter.
// If a required letter is unavailable, return false.
// Time O(n + m), space O(1) for the fixed lowercase alphabet.
function canConstruct(ransomNote, magazine) {
  let counts = {};
  for (let i = 0; i < magazine.length; i++) {
    let letter = magazine[i];
    counts[letter] = (counts[letter] || 0) + 1;
  }
  for (let i = 0; i < ransomNote.length; i++) {
    let letter = ransomNote[i];
    if (!counts[letter]) return false;
    counts[letter]--;
  }
  return true;
}
console.log(canConstruct("aa", "aab")); // true
