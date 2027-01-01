const names: string[] =['Sachin', 'Raj', 'Uday']
const ids: number[] =[10, 20, 30, 40]
const status: boolean[]=[true, false, false, true]

// Array of objects!!

const empDataArray: {name:string, id:number, salary:number}[]=
[
    {name:'Sachin',id:101, salary: 3000},
    {name:'Raj', id: 201, salary: 2000},
    {name:'Uday', id:305, salary: 4700}
]

// console.log(empDataArray);

empDataArray.push({name:'Ram', id:111, salary: 4000})

empDataArray.forEach((value)=>{
    console.log(value);
})
console.log("*".repeat(20));

let empdata =empDataArray.filter(data=> data.salary>3000)
empdata.forEach((data)=> console.log(data))
