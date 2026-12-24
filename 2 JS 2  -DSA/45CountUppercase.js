// Count uppercase English letters using a simple loop.
function countUppercase(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    if (text[i] >= "A" && text[i] <= "Z") {
      count++;
    }
  }

  return count;
}

console.log(countUppercase("Hello JS World")); // 4
