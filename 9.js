
const products = [
    {name:"mouse",price:500},
    {name:"keyboard",price:1000},
    {name:"monitar",price:8000}
]

const totalSum = products.reduce((acc,pro)=>acc+pro.price,0)
console.log(totalSum)