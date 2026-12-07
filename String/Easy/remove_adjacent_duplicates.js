// Remove adjacent duplicates in a string

function removeAdjacentDuplicate(str){
    let result = "";

    for(let i =0 ; i<str.length;i++){
        if(result[result.length -1] !== str[i]){
            result += str[i]
        }
    }
    return result;
}

console.log(removeAdjacentDuplicate("aaabbbcccddd"));
console.log(removeAdjacentDuplicate("abcdef"));