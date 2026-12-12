
function countInversions(arr) {

    function mergeSort(arr) {
        let n = arr.length;

        if (n <= 1) {
            return { arr, count: 0 };
        }

        let mid = Math.floor(n / 2);

        let left = mergeSort(arr.slice(0, mid));
        let right = mergeSort(arr.slice(mid));

        let merged = merge(left.arr, right.arr);

        return {
            arr: merged.arr,
            count: left.count + right.count + merged.count
        };
    }

    function merge(left, right) {
        let i = 0;
        let j = 0;

        let result = [];
        let count = 0;

        while (i < left.length && j < right.length) {

            if (left[i] <= right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);

                // Count remaining elements in left array
                count += left.length - i;

                j++;
            }
        }

        // Add remaining elements
        while (i < left.length) {
            result.push(left[i]);
            i++;
        }

        while (j < right.length) {
            result.push(right[j]);
            j++;
        }

        return { arr: result, count };
    }

    return mergeSort(arr).count;
}

// Example
let arr = [5, 3, 2, 4, 1];

console.log(countInversions(arr)); // 8
