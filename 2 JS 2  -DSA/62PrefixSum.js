// Each result contains the sum up to that index.
function prefixSum(arr) {
  let result = [];
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    result.push(sum);
  }
  return result;
}

console.log(prefixSum([2, 3, 4, 1])); // [2, 5, 9, 10]
