// LeetCode 198 - House Robber (Medium)
// https://leetcode.com/problems/house-robber/
// At each house choose between skipping it and taking it plus the best
// amount from two houses back. Adjacent houses cannot both be selected.
// Time O(n), space O(1).
function rob(nums) {
  let twoBack = 0;
  let oneBack = 0;
  for (let i = 0; i < nums.length; i++) {
    let take = twoBack + nums[i];
    let best = Math.max(take, oneBack);
    twoBack = oneBack;
    oneBack = best;
  }
  return oneBack;
}
console.log(rob([2, 7, 9, 3, 1])); // 12
