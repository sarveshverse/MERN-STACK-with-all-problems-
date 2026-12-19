// Combine two arrays in their original order.
function mergeArrays(first, second) {
  let result = [];
  for (let i = 0; i < first.length; i++) {
    result.push(first[i]);
  }
  for (let i = 0; i < second.length; i++) {
    result.push(second[i]);
  }
  return result;
}

console.log(mergeArrays([1, 2], [3, 4])); // [1, 2, 3, 4]
