/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let max = 0
    let left = 0, right = 1;
    while (right < prices.length) {
        if (prices[left] < prices[right]) {
            let diff = prices[right] - prices[left]
            max = Math.max(max, diff)
        } else {
            left = right
        }
        right++
    }

    return max
};

console.log(maxProfit([7, 1, 5, 3, 6, 4]))
console.log(maxProfit([7, 6, 4, 3, 1]))