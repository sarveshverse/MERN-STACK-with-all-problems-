// Linear search checks each element until it finds the target.
// Works with sorted or unsorted arrays.
// Time: O(n), extra space: O(1).
function linearSearch(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) {
      return i; // Return the index where the target is found.
    }
  }
  return -1; // Not found.
}

console.log(linearSearch([8, 3, 6, 2], 6)); // 2
console.log(linearSearch([8, 3, 6, 2], 9)); // -1
console.log(linearSearch([], 5)); // -1
