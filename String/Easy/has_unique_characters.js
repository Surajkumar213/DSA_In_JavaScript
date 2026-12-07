// check if a string has all unique characters

function hasUniqueCharacters(Str){
    for(let i =0;i<Str.length;i++){
        for(let j = i+1; j<Str.length;j++){
            if(Str[i]===Str[j]){
                return false;
            }
        }
    }
    return true;
}


console.log(hasUniqueCharacters("hello"));
console.log(hasUniqueCharacters("world"));