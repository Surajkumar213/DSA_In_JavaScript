// remove duplicate from sorted array
// that code will remove the duplicate from the sorted array 
// and return the new array without duplicates

function RemoveDuplicate(arr) {
    if (arr.length === 0) return 0;

    let i = 0;
    let j = 1;

    while (j < arr.length) {
        if (arr[i] !== arr[j]) {
            i++;
            arr[i] = arr[j];
        }
        j++;
    }

    return arr.slice(0, i + 1);
}

console.log(RemoveDuplicate([1, 1, 2, 2, 3, 3, 4, 5]));
