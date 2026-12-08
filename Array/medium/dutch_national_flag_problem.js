// sort an Array of 0's,1's and 2's ( dutch national flag problem )

function sortedArray(arr){
    let low =0;
    let mid = 0;
    let high = arr.length -1;

    while(mid <= high){
        if(arr[mid] ===0){
            let temp = arr[low];
            arr[low] = arr[mid];
            arr[mid] = temp;
            low++;
            mid++;
        }
        else if(arr[mid] ===1){
            mid++;
        }
        else{
            let temp = arr[mid];
            arr[mid] = arr[high];
            arr[high] = temp;
            high--;
        }
    }
    return arr;
}

console.log(sortedArray([0,1,2,0,1,2,0,1,2])); // [0,0,0,1,1,1,2,2,2]