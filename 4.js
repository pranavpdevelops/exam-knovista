
function vowels(str){
    let num = 0
    for(let char of str){
        if("aeiou".includes(char)){
            num++
        }
    }
    return num
}
console.log(vowels("javascript"))