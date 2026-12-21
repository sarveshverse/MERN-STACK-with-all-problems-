// Keep nonzero numbers in order, then add the zeros.
function moveZeros(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      result.push(arr[i]);
    }
  }
  while (result.length < arr.length) {
    result.push(0);
  }
  return result;
}
console.log(moveZeros([0, 4, 0, 2, 7])); // [4, 2, 7, 0]
