// kadane's algorithm (maximum subarray sum)


function maxSubarraySum(arr) {
    let currentSum = 0;
    let maxSum = -Infinity;

    for (let i = 0; i < arr.length; i++) {

        currentSum += arr[i];

        maxSum = Math.max(maxSum, currentSum);

        if (currentSum < 0) {
            currentSum = 0;
        }
    }

    return maxSum;
}

let arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

console.log(maxSubarraySum(arr)); // 6
