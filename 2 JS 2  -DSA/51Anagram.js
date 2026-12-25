// Anagrams contain the same letters in a different order.
function isAnagram(first, second) {
  let a = first.split("").sort().join("");
  let b = second.split("").sort().join("");

  return a === b;
}

console.log(isAnagram("listen", "silent")); // true
