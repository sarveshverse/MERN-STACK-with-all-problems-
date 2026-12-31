// LeetCode 228 - Summary Ranges (Easy)
// https://leetcode.com/problems/summary-ranges/
// Walk through the sorted array and group consecutive numbers.
// Time O(n), space O(1) excluding the output (fixed-width integers).
function summaryRanges(nums) {
  let result = [];
  let i = 0;
  while (i < nums.length) {
    let start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) {
      i++;
    }
    if (start === nums[i]) result.push(String(start));
    else result.push(start + "->" + nums[i]);
    i++;
  }
  return result;
}
console.log(summaryRanges([0, 1, 2, 4, 5, 7])); // ["0->2", "4->5", "7"]
