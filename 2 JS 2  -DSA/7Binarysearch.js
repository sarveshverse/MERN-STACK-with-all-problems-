// Binary search requires a sorted array.
// Time complexity: O(log n), space complexity: O(1).
function binarySearch(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (numbers[middle] === target) return middle;
    if (numbers[middle] < target) left = middle + 1;
    else right = middle - 1;
  }

  return -1;
}

const numbers = [2, 4, 6, 8, 10, 12];
console.log(binarySearch(numbers, 8)); // 3
console.log(binarySearch(numbers, 7)); // -1

// Check boundaries and empty input with Node's built-in assertions.
const assert = require('node:assert/strict');
assert.equal(binarySearch(numbers, 2), 0);
assert.equal(binarySearch(numbers, 12), 5);
assert.equal(binarySearch([], 2), -1);
assert.equal(binarySearch([5], 5), 0);
assert.equal(binarySearch([5], 4), -1);
console.log('Binary search boundary tests passed.');
