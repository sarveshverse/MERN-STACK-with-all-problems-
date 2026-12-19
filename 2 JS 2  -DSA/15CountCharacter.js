// Count how many times a given character appears.
function countCharacter(str, target) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === target) {
      count++;
    }
  }
  return count;
}

console.log(countCharacter("banana", "a")); // 3
