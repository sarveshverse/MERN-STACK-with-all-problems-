// Find values from the first array that are absent from the second.
function arrayDifference(first, second) {
  let result = [];
  for (let i = 0; i < first.length; i++) {
    if (!second.includes(first[i])) {
      result.push(first[i]);
    }
  }
  return result;
}

console.log(arrayDifference([1, 2, 3, 4], [2, 4])); // [1, 3]
