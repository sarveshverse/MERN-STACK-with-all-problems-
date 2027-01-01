// LeetCode 219 - Contains Duplicate II (Easy)
// https://leetcode.com/problems/contains-duplicate-ii/
// Remember the most recent index of each number.
// A repeated number qualifies only if the index gap is at most k.
// Time O(n) expected, space O(n).
function containsNearbyDuplicate(nums, k) {
  let lastIndex = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (lastIndex.has(nums[i]) && i - lastIndex.get(nums[i]) <= k) {
      return true;
    }
    lastIndex.set(nums[i], i);
  }
  return false;
}
console.log(containsNearbyDuplicate([1, 2, 3, 1], 3)); // true
