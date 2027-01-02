// LeetCode 88 - Merge Sorted Array (Easy)
// https://leetcode.com/problems/merge-sorted-array/
// Fill nums1 from the end, choosing the larger remaining number.
// Time O(m + n), extra space O(1).
function merge(nums1, m, nums2, n) {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }
    k--;
  }
}
let nums1 = [1, 3, 0, 0];
merge(nums1, 2, [2, 4], 2);
console.log(nums1); // [1, 2, 3, 4]
