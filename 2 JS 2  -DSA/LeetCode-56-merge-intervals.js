// LeetCode 56 - Merge Intervals (Medium)
// https://leetcode.com/problems/merge-intervals/
// Sort intervals by start time. Merge overlapping intervals as we scan.
// Time O(n log n), space O(n) including the result and typical sorting storage.
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  let result = [];
  for (let i = 0; i < intervals.length; i++) {
    let start = intervals[i][0];
    let end = intervals[i][1];
    let last = result[result.length - 1];
    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      result.push([start, end]);
    }
  }
  return result;
}
console.log(merge([[1, 3], [2, 6], [8, 10], [15, 18]])); // [[1, 6], [8, 10], [15, 18]]
