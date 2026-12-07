// Remove all spaces from a string

function removeSpace(str){
    let result="";

    for(let i=0;i<str.length;i++){
        if(str[i]!==" "){
            result += str[i];
        }
    }

    return result;
}

console.log(removeSpace("hello world javascript"));
console.log(removeSpace("whitespaces"));