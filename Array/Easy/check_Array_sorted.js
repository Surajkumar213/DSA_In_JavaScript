// check the array is sorted or not

function isSorted(arr){
    if(arr.length <= 1){
        return true;
    }
    for(let i = 1; i < arr.length; i++){
        if(arr[i] < arr[i-1]){
            return false;
        }
    }
    return true;
}

console.log(isSorted([1, 2, 3, 4, 5])); // Output: true
console.log(isSorted([5, 4, 3, 2, 1])); // Output: false
