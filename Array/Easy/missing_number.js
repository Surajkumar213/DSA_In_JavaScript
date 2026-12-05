// find the missing number in an array of numbers from 0 to n

function missing_number(arr){
    let n = arr.length;
    let total = (n * (n + 1)) / 2;
    let actualSum = 0;
    for(let i = 0; i < arr.length; i++) {
        actualSum += arr[i];
    }

    let missingNumber = total - actualSum;
    return missingNumber;

    // let sum = arr.reduce((acc, curr) => acc + curr, 0);
    // return total - sum;
}


console.log(missing_number([0, 1, 3, 4, 5])); // Output: 2
console.log(missing_number([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20])); // Output: 11