
function check(str1){
    let reverse = str1.split("").reverse("").join("")
    return str1==reverse
}
console.log(check("lol"))