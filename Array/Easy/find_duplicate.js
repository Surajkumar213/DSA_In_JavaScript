
function findDuplicate(arr) {
    let slow = arr[0];
    let fast = arr[0];

    // Step 1: Detect cycle
    do {
        slow = arr[slow];
        fast = arr[arr[fast]];
    } while (slow !== fast);

    // Step 2: Find duplicate number
    slow = arr[0];

    while (slow !== fast) {
        slow = arr[slow];
        fast = arr[fast];
    }

    return slow;
}

console.log(findDuplicate([1, 3, 4, 2, 2]));
