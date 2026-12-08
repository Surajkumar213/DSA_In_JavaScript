// merge two sorted Array without Extra space


function merge(arr1, arr2) {
    let n = arr1.length;
    let m = arr2.length;

    let gap = Math.ceil((n + m) / 2);

    while (gap > 0) {
        let left = 0;
        let right = left + gap;

        while (right < n + m) {

            // Both pointers in arr1
            if (left < n && right < n) {
                if (arr1[left] > arr1[right]) {
                    [arr1[left], arr1[right]] =
                    [arr1[right], arr1[left]];
                }
            }

            // Left in arr1, right in arr2
            else if (left < n && right >= n) {
                if (arr1[left] > arr2[right - n]) {
                    [arr1[left], arr2[right - n]] =
                    [arr2[right - n], arr1[left]];
                }
            }

            // Both pointers in arr2
            else {
                if (arr2[left - n] > arr2[right - n]) {
                    [arr2[left - n], arr2[right - n]] =
                    [arr2[right - n], arr2[left - n]];
                }
            }

            left++;
            right++;
        }

        if (gap === 1) {
            gap = 0;
        } else {
            gap = Math.ceil(gap / 2);
        }
    }

    return [...arr1, ...arr2];
}

let arr1 = [1, 4, 7, 8, 10];
let arr2 = [2, 3, 9];

console.log(merge(arr1, arr2));
