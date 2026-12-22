// Find common values in two arrays of distinct numbers.
function intersection(a, b) {
  let result = [];
  for (let i = 0; i < a.length; i++) {
    if (b.includes(a[i])) {
      result.push(a[i]);
    }
  }
  return result;
}
console.log(intersection([1, 2, 3], [2, 3, 4])); // [2, 3]
