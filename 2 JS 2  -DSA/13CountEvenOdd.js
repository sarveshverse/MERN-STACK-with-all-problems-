// Count how many integers are even and how many are odd.
// An even number has a remainder of 0 when divided by 2.
// Time: O(n), extra space: O(1).
function countEvenOdd(numbers) {
  let even = 0;
  let odd = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  }

  return { even: even, odd: odd };
}

console.log(countEvenOdd([1, 2, 3, 4, 6])); // { even: 3, odd: 2 }
console.log(countEvenOdd([0, -2, -3])); // { even: 2, odd: 1 }
console.log(countEvenOdd([])); // { even: 0, odd: 0 }
