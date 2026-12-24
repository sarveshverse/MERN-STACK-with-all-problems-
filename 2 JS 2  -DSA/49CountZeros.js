// Count how many elements in an array are zero.
function countZeros(numbers) {
  let count = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 0) {
      count++;
    }
  }

  return count;
}

console.log(countZeros([0, 5, 0, 3, 0, 2])); // 3
