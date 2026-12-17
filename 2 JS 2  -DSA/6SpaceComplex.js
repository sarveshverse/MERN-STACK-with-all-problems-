// Space complexity measures how much extra memory an algorithm uses.
// Input storage is not counted when describing auxiliary space.

// O(1) extra space: just one running total regardless of input length.
function sumNumbers(numbers) {
  let total = 0;
  for (const number of numbers) total += number;
  return total;
}

// O(n) extra space: a second array grows with the input length.
// slice() makes a shallow copy; nested objects are still shared.
function copyNumbers(numbers) {
  return numbers.slice();
}

const values = [10, 20, 30];
const copied = copyNumbers(values);
copied.push(40);

console.log(sumNumbers(values)); // 60
console.log(values); // [10, 20, 30] (original unchanged)
console.log(copied); // [10, 20, 30, 40]

// Both examples take O(n) time because they visit or copy n elements.
