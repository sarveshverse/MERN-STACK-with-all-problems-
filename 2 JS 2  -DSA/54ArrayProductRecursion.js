// Find the product of all array elements using recursion.
function product(numbers, index = 0) {
  if (index === numbers.length) return 1;

  return numbers[index] * product(numbers, index + 1);
}

console.log(product([2, 3, 4])); // 24
