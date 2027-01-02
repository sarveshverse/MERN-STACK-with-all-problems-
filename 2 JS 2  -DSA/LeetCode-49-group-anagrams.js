// LeetCode 49 - Group Anagrams (Medium)
// https://leetcode.com/problems/group-anagrams/
// Sort the letters of each word to make a common key for anagrams.
// Store words with the same key together.
// Time O(n*k*log(k)), space O(n*k), where k is maximum word length.
function groupAnagrams(words) {
  let groups = new Map();
  for (let word of words) {
    let key = word.split("").sort().join("");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(word);
  }
  return Array.from(groups.values());
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate"])); // [["eat","tea","ate"],["tan"]]
