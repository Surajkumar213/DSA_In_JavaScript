// first non-repeating character in a string

function firstNonRepeating(str) {
    let map = {};

    // Step 1: Count character frequency
    for (let char of str) {
        map[char] = (map[char] || 0) + 1;
    }

    // Step 2: Find first non-repeating character
    for (let char of str) {
        if (map[char] === 1) {
            return char;
        }
    }

    return null;
}

console.log(firstNonRepeating("aabbcdeff")); // c
console.log(firstNonRepeating("aabb"));     // null
console.log(firstNonRepeating("swiss"));    // w