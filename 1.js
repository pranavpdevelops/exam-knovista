
const numbers =[2,5,8,11,14,17,20]

const even = numbers.filter((num)=> num%2===0)
console.log(even)
const square = even.map((eve)=>eve*eve)
console.log(square)