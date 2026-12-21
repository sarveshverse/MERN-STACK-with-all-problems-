// Check whether numbers are in ascending order (duplicates allowed).
function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}
console.log(isSorted([2, 4, 4, 9])); // true
