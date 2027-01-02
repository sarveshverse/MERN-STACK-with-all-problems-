// LeetCode 217 - Contains Duplicate (Easy)
// https://leetcode.com/problems/contains-duplicate/
// Store each number in a Set. If it is already present, return true.
// Time O(n) expected, space O(n).
function containsDuplicate(nums) {
  let seen = new Set();
  for (let num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}
console.log(containsDuplicate([1, 2, 3, 1])); // true
