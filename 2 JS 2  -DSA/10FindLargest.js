// Find the largest number using one simple loop.
// Time: O(n), extra space: O(1).
function findLargest(numbers) {
  if (numbers.length === 0) return null;

  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

console.log(findLargest([5, 2, 12, 7])); // 12
console.log(findLargest([-8, -3, -10])); // -3
console.log(findLargest([])); // null
