
const students =[
    {name:"arun",score:45},
    {name:"rahul",score:80},
    {name:"anu",score:55},
    {name:"meera",score:30},
]

const names = students.filter((stud)=>stud.score>50)
console.log(names)
const mark = names.map((nam)=>nam.name)
console.log(mark)