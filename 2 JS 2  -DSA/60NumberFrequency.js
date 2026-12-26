// Count how many times each number appears.
function numberFrequency(numbers) {
  let counts = {};
  for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];
    if (counts[number] === undefined) {
      counts[number] = 1;
    } else {
      counts[number]++;
    }
  }
  return counts;
}

console.log(numberFrequency([1, 2, 1, 3, 2])); // { 1: 2, 2: 2, 3: 1 }
