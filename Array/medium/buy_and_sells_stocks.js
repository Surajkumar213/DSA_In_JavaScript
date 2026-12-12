// best - time to buy and sell stocks

function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
        let profit = prices[i] - minPrice;
        if (profit > maxProfit) {
            maxProfit = profit;
        }
    }
    return maxProfit;
}

array = [7, 1, 5, 3, 6, 4];
console.log(maxProfit(array));
array = [70,30, 50, 10, 20, 90];
console.log(maxProfit(array));
