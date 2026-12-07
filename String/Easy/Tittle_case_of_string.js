// convert a sentence to title case

function TittleCase(str){
    let words = str.split(" ");
    let result =[];

    for(let i = 0; i<words.length;i++){
        let word = words[i];

        if(word.length > 0){
           let firstChar = word[0].toUpperCase();
            let remaining = word.slice(1).toLowerCase();

            result.push(firstChar + remaining);
        }
    }
    return result.join(" ");
}

console.log(TittleCase("hello world from javascript"));