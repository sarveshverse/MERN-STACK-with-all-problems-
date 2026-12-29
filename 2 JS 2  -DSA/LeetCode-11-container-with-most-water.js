// LeetCode 11 - Container With Most Water (Medium)
// https://leetcode.com/problems/container-with-most-water/
// Start with the widest pair of lines. Area is width times shorter height.
// Move the shorter line inward because keeping it cannot improve the area.
// Time O(n), space O(1).
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    let area = (right - left) * Math.min(height[left], height[right]);
    if (area > best) best = area;
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // 49
