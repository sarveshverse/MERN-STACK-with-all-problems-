// Collect all distinct values from both arrays.
function union(first, second) {
  let result = [];
  let numbers = first.concat(second);

  for (let i = 0; i < numbers.length; i++) {
    if (!result.includes(numbers[i])) {
      result.push(numbers[i]);
    }
  }

  return result;
}

console.log(union([1, 2, 3], [2, 4, 5])); // [1, 2, 3, 4, 5]
