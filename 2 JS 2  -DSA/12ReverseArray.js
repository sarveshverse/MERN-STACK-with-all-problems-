// Reverse an array without using reverse().
// Swap the first and last values, then move toward the middle.
// A copy keeps the original input unchanged.
// Time: O(n), extra space: O(n) for the copy.
function reverseArray(numbers) {
  let result = numbers.slice();
  let left = 0;
  let right = result.length - 1;

  while (left < right) {
    let temp = result[left];
    result[left] = result[right];
    result[right] = temp;
    left++;
    right--;
  }
  return result;
}

let numbers = [1, 2, 3, 4];
console.log(reverseArray(numbers)); // [4, 3, 2, 1]
console.log(numbers); // [1, 2, 3, 4]
console.log(reverseArray([])); // []
