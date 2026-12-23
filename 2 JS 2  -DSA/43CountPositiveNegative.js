// Problem: count positive and negative numbers.
function countNumbers(arr) {
  let positive = 0;
  let negative = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      positive++;
    } else if (arr[i] < 0) {
      negative++;
    }
  }
  return { positive: positive, negative: negative };
}
console.log(countNumbers([2, -3, 0, 5, -1])); // { positive: 2, negative: 2 }
