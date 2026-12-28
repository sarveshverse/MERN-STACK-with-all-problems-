// LeetCode 35 - Search Insert Position (Easy)
// https://leetcode.com/problems/search-insert-position/
// Idea: Binary search a sorted array. At the end left is the insert position.
// Time O(log n), space O(1).
function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let middle = Math.floor((left + right) / 2);
    if (nums[middle] === target) return middle;
    if (nums[middle] < target) left = middle + 1;
    else right = middle - 1;
  }

  return left;
}

console.log(searchInsert([1, 3, 5, 6], 2)); // 1
