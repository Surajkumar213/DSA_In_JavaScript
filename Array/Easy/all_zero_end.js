// move the all zero from the end of array
function move_all_zero(arr) {
    let j = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] !== 0) {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            j++;
        }
    }

    return arr
}

console.log(move_all_zero([0,0,1, 0, 2, 0, 3, 0, 4, 5]));