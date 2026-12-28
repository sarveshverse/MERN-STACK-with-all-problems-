// LeetCode 121 - Best Time to Buy and Sell Stock (Easy)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// Idea: Remember the cheapest price seen so far.
// For each later day, calculate profit if we sell that day.
// Time O(n), space O(1).
function maxProfit(prices) {
  let cheapest = prices[0];
  let bestProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    let profit = prices[i] - cheapest;
    if (profit > bestProfit) bestProfit = profit;
    if (prices[i] < cheapest) cheapest = prices[i];
  }

  return bestProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
