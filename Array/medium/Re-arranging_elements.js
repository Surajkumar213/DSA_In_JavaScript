// Re-arranging elements in an array based on a specific condition or order can be done using various methods in JavaScript.
//  Below is an example of how to rearrange 
// elements in an array so that all even numbers come before 
// odd numbers while maintaining their relative order.

function Re_arrange_alternatively(arr){
    let left = 0
    let right =arr.length - 1

    result =[]

    while(left < right){
        result += arr[right]
        right --

        if(left <= right){
        result += arr[left]
        left ++
        }
    }
    return result
}


arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(Re_arrange_alternatively(arr));