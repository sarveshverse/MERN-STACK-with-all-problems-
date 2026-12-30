// LeetCode 70 - Climbing Stairs (Easy)
// https://leetcode.com/problems/climbing-stairs/
// Each step can be reached from one or two steps below.
// Add the previous two counts to get the next count.
// Time O(n), extra space O(1).
function climbStairs(n) {
  let previous = 1;
  let current = 1;
  for (let i = 2; i <= n; i++) {
    let next = previous + current;
    previous = current;
    current = next;
  }
  return current;
}

console.log(climbStairs(5)); // 8
