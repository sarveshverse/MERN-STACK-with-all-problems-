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
