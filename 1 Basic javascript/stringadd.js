// The + operator concatenates when one operand is a string.
const firstName = "Java";
const lastName = "Script";
console.log(firstName + lastName); // JavaScript

// Adding two number-like strings also joins text.
console.log("10" + "5"); // "105"

// Convert both strings to numbers before doing arithmetic.
function addNumberStrings(first, second) {
  return Number(first) + Number(second);
}

console.log(addNumberStrings("10", "5")); // 15
console.log(addNumberStrings("2.5", "1.5")); // 4

// Number() produces NaN for invalid numeric text; check inputs in real apps.
console.log(Number.isNaN(addNumberStrings("hello", "5"))); // true
