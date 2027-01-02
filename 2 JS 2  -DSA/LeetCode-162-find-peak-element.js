// LeetCode 162 - Find Peak Element (Medium)
// https://leetcode.com/problems/find-peak-element/
// Compare the middle value with its right neighbor.
// Move toward the rising side, which must contain a peak.
// Time O(log n), space O(1).
function findPeakElement(nums) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return left;
}
console.log(findPeakElement([1, 2, 3, 1])); // 2
