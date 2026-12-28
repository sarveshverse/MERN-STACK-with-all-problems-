// LeetCode 53 - Maximum Subarray (Medium)
// https://leetcode.com/problems/maximum-subarray/
// Idea: At each number, either start a new subarray or continue the previous one.
// Keep the largest sum seen so far.
// Time O(n), space O(1).
function maxSubArray(nums) {
  let currentSum = nums[0];
  let bestSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    if (currentSum > bestSum) bestSum = currentSum;
  }

  return bestSum;
}

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
