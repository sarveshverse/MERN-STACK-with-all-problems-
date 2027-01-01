// LeetCode 290 - Word Pattern (Easy)
// https://leetcode.com/problems/word-pattern/
// Each pattern letter must match exactly one word and vice versa.
// Use two maps to check both directions.
// Time O(n) expected, space O(n), where n is total input length.
function wordPattern(pattern, s) {
  let words = s.split(" ");
  if (pattern.length !== words.length) return false;
  let letterToWord = new Map();
  let wordToLetter = new Map();
  for (let i = 0; i < pattern.length; i++) {
    let letter = pattern[i];
    let word = words[i];
    if (letterToWord.has(letter) && letterToWord.get(letter) !== word) return false;
    if (wordToLetter.has(word) && wordToLetter.get(word) !== letter) return false;
    letterToWord.set(letter, word);
    wordToLetter.set(word, letter);
  }
  return true;
}
console.log(wordPattern("abba", "dog cat cat dog")); // true
