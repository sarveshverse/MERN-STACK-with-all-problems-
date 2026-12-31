// LeetCode 153 - Find Minimum in Rotated Sorted Array (Medium)
// https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
// Compare the middle value with the rightmost value.
// If middle is larger, the minimum is to its right.
// Otherwise the minimum is at middle or to its left.
// Time O(log n), space O(1).
function findMin(nums) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] > nums[right]) left = mid + 1;
    else right = mid;
  }
  return nums[left];
}
console.log(findMin([4, 5, 6, 7, 0, 1, 2])); // 0
