// next permutation


function nextPermutation(arr) {
    let n = arr.length;
    let index = -1;

    // Step 1: Find breakpoint
    for (let i = n - 2; i >= 0; i--) {
        if (arr[i] < arr[i + 1]) {
            index = i;
            break;
        }
    }

    // Step 2: If breakpoint exists
    if (index !== -1) {
        for (let i = n - 1; i > index; i--) {
            if (arr[i] > arr[index]) {
                [arr[i], arr[index]] =
                [arr[index], arr[i]];
                break;
            }
        }
    }

    // Step 3: Reverse remaining elements
    let left = index + 1;
    let right = n - 1;

    while (left < right) {
        [arr[left], arr[right]] =
        [arr[right], arr[left]];

        left++;
        right--;
    }

    return arr;
}

let arr = [1, 2, 3];

console.log(nextPermutation(arr));
// [1, 3, 2]
