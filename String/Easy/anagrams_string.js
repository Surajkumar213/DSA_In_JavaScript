// anagram of strings

function areAnagrams(str1, str2) {
    // Remove spaces and convert to lowercase
    // const normalizedStr1 = str1.replace(/\s+/g, '').toLowerCase();
    // const normalizedStr2 = str2.replace(/\s+/g, '').toLowerCase();
    // return normalizedStr1.split('').sort().join('') === normalizedStr2.split('').sort().join('');

    //using loop 
    if (str1.length !== str2.length) {
        return false;
    }

    for (let char of str1) {
        if (!str2.includes(char)) {
            return false;
        }
    }
    return true;
}

// Example usage:
console.log(areAnagrams("listen", "silent")); // Output: true
console.log(areAnagrams("hello", "world")); // Output: false