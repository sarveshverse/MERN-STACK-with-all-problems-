// LeetCode 136 - Single Number (Easy)
// https://leetcode.com/problems/single-number/
// XOR cancels equal numbers: a ^ a = 0 and a ^ 0 = a.
// Every paired number disappears, leaving the single number.
// Time O(n), space O(1).
function singleNumber(nums) {
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    result = result ^ nums[i];
  }
  return result;
}
console.log(singleNumber([4, 1, 2, 1, 2])); // 4
