// find SubArray with given sum

function findSubArrayWithSum(arr, targetSum) {
    let currentSum = 0;
    let start = 0;
    let end = 0;

    for (let i = 0; i < arr.length; i++) {
        currentSum += arr[i];
        end = i;

        while (currentSum > targetSum && start <= end) {
            currentSum -= arr[start];
            start++;
        }

        if (currentSum === targetSum) {
            return arr.slice(start, end + 1);
        }
    }

    return null;
}

let arr = [1, 2, 3, 7, 5];
let targetSum = 12;
console.log(findSubArrayWithSum(arr, targetSum)); // [2, 3, 7]