// find the intersection of two arrays

function intersection(arr1, arr2) {
    let temp = [];

    //0(n + m) solution
    let i =0;
    let j =0;

    while(i < arr1.length && j < arr2.length) {
        if(arr1[i] === arr2[j]) {
            temp.push(arr1[i]);
            i++;
            j++;
        }
        else if(arr1[i] < arr2[j]) {
            i++;
        }
        else {
            j++;
        }
    }


    //0(n^2) solution
    // for(let i = 0; i < arr1.length; i++) {
    //     for(let j =0; j < arr2.length; j++) {
    //         if(arr1[i] === arr2[j]) {
    //             console.log(arr1[i]);
    //             temp.push(arr1[i]);
    //         }
    //     }
    // }
    return temp;
}

console.log(intersection([1, 2, 3, 4, 5], [4, 5, 6, 7, 8])); // Output: [4, 5]
console.log(intersection([1, 2, 3], [4, 5, 6])); // Output: []