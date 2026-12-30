// LeetCode 27 - Remove Element (Easy)
// https://leetcode.com/problems/remove-element/
// Keep only values different from val at the front of the array.
// The write index also counts the kept values.
// Time O(n), extra space O(1).
function removeElement(nums, val) {
  let write = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[write] = nums[i];
      write++;
    }
  }
  return write;
}

console.log(removeElement([3, 2, 2, 3], 3)); // 2
