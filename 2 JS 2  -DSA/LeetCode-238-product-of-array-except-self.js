// LeetCode 238 - Product of Array Except Self (Medium)
// https://leetcode.com/problems/product-of-array-except-self/
// Idea: First multiply values before each position, then values after it.
// Do not divide; zeros work correctly too.
// Time O(n), extra space O(1) excluding the returned array.
function productExceptSelf(nums) {
  let answer = [];
  let product = 1;

  for (let i = 0; i < nums.length; i++) {
    answer[i] = product;
    product = product * nums[i];
  }

  product = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] = answer[i] * product;
    product = product * nums[i];
  }

  return answer;
}

console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
