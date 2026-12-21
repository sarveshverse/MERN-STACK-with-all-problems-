// Copy every character except a space.
function removeSpaces(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      result += str[i];
    }
  }
  return result;
}
console.log(removeSpaces("I love JavaScript")); // IloveJavaScript
