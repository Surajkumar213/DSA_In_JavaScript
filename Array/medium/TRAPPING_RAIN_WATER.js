// Trapping rain water problem

function trap(height) {
    let left = 0
    let right = height.length - 1

    leftMax = 0
    rightMax = 0

    water = 0
    while(left < right){
        if(height[left] <= height[right]){
            if(height[left] >= leftMax){
                leftMax = height[left]
            }else{
                water += leftMax - height[left]
            }
            left++
        }else{
            if(height(right) >= rightMax){
                rightMax = height[right]
            }else{
                water += rightMax - height[right]
            }
            right--
        }
    }
    return water;
}

arr = [4, 2, 0, 3, 2, 5]
console.log(trap(arr));