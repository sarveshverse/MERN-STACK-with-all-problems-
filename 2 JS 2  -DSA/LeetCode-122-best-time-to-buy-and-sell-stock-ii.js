// LeetCode 122 - Best Time to Buy and Sell Stock II (Medium)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/
// Collect every positive price increase; several trades are allowed.
// Time O(n), space O(1).
function maxProfit(prices) {
  let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1]) {
      profit += prices[i] - prices[i - 1];
    }
  }
  return profit;
}
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 7
