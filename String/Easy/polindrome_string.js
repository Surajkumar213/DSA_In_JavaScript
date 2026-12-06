// This function checks if a given string is a palindrome or not
function ispalindrome(str) {
    let j=str.length-1;
    for (let i=0;i<str.length/2;i++){
        if(str[i]!==str[j]){
            return false;
        }
        j--;
    }
    return true;
}

console.log(ispalindrome("madam")); // Output: true
console.log(ispalindrome("hello")); // Output: false
console.log(ispalindrome("racecar")); // Output: true
console.log(ispalindrome("A man a plan a canal Panama")); // Output: false
console.log(ispalindrome("121")); // Output: true