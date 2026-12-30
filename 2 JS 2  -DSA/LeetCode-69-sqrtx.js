// LeetCode 69 - Sqrt(x) (Easy)
// https://leetcode.com/problems/sqrtx/
// Binary search for the largest integer whose square is at most x.
// Save each valid middle value and search for a larger one.
// Time O(log x) for x >= 2, extra space O(1).
function mySqrt(x) {
  let left = 0;
  let right = x;
  let answer = 0;
  while (left <= right) {
    let middle = Math.floor((left + right) / 2);
    if (middle * middle <= x) {
      answer = middle;
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }
  return answer;
}

console.log(mySqrt(8)); // 2
