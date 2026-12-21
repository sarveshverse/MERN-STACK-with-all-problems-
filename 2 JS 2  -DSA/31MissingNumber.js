// The array contains numbers from 1 to n with one missing and no duplicates.
function missingNumber(arr, n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  for (let i = 0; i < arr.length; i++) {
    total -= arr[i];
  }
  return total;
}
console.log(missingNumber([1, 2, 4, 5], 5)); // 3
