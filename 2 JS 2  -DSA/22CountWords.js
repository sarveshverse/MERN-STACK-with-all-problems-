// Count words, including when there are extra spaces.
function countWords(str) {
  str = str.trim();
  if (str === "") {
    return 0;
  }
  return str.split(/\s+/).length;
}

console.log(countWords("JavaScript  is fun")); // 3
