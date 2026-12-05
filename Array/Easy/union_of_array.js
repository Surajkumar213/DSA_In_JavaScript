
function union(arr1, arr2) {
    let temp = [];

    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        let value;

        if (arr1[i] === arr2[j]) {
            value = arr1[i];
            i++;
            j++;
        } 
        else if (arr1[i] < arr2[j]) {
            value = arr1[i];
            i++;
        } 
        else {
            value = arr2[j];
            j++;
        }

        if (temp.length === 0 || temp[temp.length - 1] !== value) {
            temp.push(value);
        }
    }

    while (i < arr1.length) {
        if (temp.length === 0 || temp[temp.length - 1] !== arr1[i]) {
            temp.push(arr1[i]);
        }
        i++;
    }

    while (j < arr2.length) {
        if (temp.length === 0 || temp[temp.length - 1] !== arr2[j]) {
            temp.push(arr2[j]);
        }
        j++;
    }

    return temp;
}

console.log(union([1, 2, 2, 3], [2, 3, 4, 4]));
console.log(union([1,2,3,4,5],[4,5,6,7,8]));
console.log(union([1,2,3,4],[5,6,7,8]))
