// Count characters recursively without a loop.
function countCharacters(text, index = 0) {
  if (index === text.length) {
    return 0;
  }
  return 1 + countCharacters(text, index + 1);
}

console.log(countCharacters("hello")); // 5
