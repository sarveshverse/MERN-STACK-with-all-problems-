// LeetCode 169 - Majority Element (Easy)
// https://leetcode.com/problems/majority-element/
// Keep a candidate and cancel pairs of different values.
// A majority occurs more than half the time, so it survives.
// Time O(n), space O(1).
function majorityElement(nums) {
  let candidate = 0;
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    if (count === 0) candidate = nums[i];
    if (nums[i] === candidate) count++;
    else count--;
  }
  return candidate;
}
console.log(majorityElement([2, 2, 1, 2])); // 2
