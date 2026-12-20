// Keep only the first occurrence of each value.
function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(removeDuplicates([2, 3, 2, 5, 3])); // [2, 3, 5]
