// LeetCode 209 - Minimum Size Subarray Sum (Medium)
// https://leetcode.com/problems/minimum-size-subarray-sum/
// All numbers are positive. Grow the window until its sum reaches target.
// Shrink from the left while the sum is large enough to find shorter windows.
// Time O(n), space O(1).
function minSubArrayLen(target, nums) {
  let left = 0;
  let sum = 0;
  let shortest = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      shortest = Math.min(shortest, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }
  if (shortest === Infinity) return 0;
  return shortest;
}
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])); // 2
