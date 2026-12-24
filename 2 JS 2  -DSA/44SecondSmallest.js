// Find the second smallest DIFFERENT number in an array.
function secondSmallest(numbers) {
  let smallest = Infinity;
  let second = Infinity;

  for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];
    if (number < smallest) {
      second = smallest;
      smallest = number;
    } else if (number > smallest && number < second) {
      second = number;
    }
  }

  if (second === Infinity) return null;
  return second;
}

console.log(secondSmallest([7, 2, 4, 2, 9])); // 4
