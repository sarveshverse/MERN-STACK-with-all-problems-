// LeetCode 14 - Longest Common Prefix (Easy)
// https://leetcode.com/problems/longest-common-prefix/
// Idea: Start with the first word and shorten it until every word starts with it.
// Time O(n * m), space O(1) extra, where m is prefix length.
function longestCommonPrefix(words) {
  if (words.length === 0) return "";

  let prefix = words[0];

  for (let i = 1; i < words.length; i++) {
    while (!words[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

console.log(longestCommonPrefix(["flower", "flow", "flight"])); // fl
