// LeetCode 55 - Jump Game (Medium)
// https://leetcode.com/problems/jump-game/
// Track the farthest index reachable from positions we can visit.
// If the current index is beyond that reach, we cannot finish.
// Time O(n), extra space O(1).
function canJump(nums) {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
  }
  return true;
}

console.log(canJump([2, 3, 1, 1, 4])); // true
