// count the occurences of a character

function OccurencesOfChar(str, char){

    let count = 0;

    for(let i=0; i<str.length; i++){
        if(str[i].toLowerCase() === char.toLowerCase()){
            count++
        }
    }
    return count;
}

console.log(OccurencesOfChar("javascript", "a"));
console.log(OccurencesOfChar("Aaple", "a"));