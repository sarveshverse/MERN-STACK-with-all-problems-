// Count a, e, i, o and u in a string.
// This beginner version works with uppercase and lowercase English letters.
// Time: O(n).
function countVowels(text) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    let letter = text[i].toLowerCase();
    if ("aeiou".includes(letter)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("JavaScript")); // 3
console.log(countVowels("HELLO")); // 2
console.log(countVowels("xyz")); // 0
