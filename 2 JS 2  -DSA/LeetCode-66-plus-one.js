// LeetCode 66 - Plus One (Easy)
// https://leetcode.com/problems/plus-one/
// Add one from the right. A nine becomes zero and carries one left.
// If every digit was nine, insert a leading one.
// Time O(n), extra space O(1) apart from array growth.
function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }
  digits.unshift(1);
  return digits;
}
console.log(plusOne([1, 2, 9])); // [1, 3, 0]
