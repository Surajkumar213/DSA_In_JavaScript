// find the majority element in an array

function majorityElement(nums) {
    let count = 0;
    let candidate = null;

    for(let num of nums) {
        if(count === 0) {
            candidate = num;
        }else if(num === candidate) {
            count++;
        } else {
            count--;
        }
    }

    let frequency = 0;
    for(let num of nums) {
        if(num === candidate) {
            frequency++;
        }
    }
    return frequency > nums.length / 2 ? candidate : null;
}

arr = [2,2,1,1,1,2,2];
console.log(majorityElement(arr));

arr1 = [1,1,2,1,1,1,2,2,2,1,1,1];
console.log(majorityElement(arr1))