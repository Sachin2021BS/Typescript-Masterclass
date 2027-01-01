type Name = string;

const emp:Name[] =['Sachin', 'Raj', 'Uday']

type Address = {
    city: string,
    pincode: number
}

type Employee = {
    name: string,
    readonly id: number,
    salary: number,
    dept: string,
    isActive?: boolean
    address: Address
}

const employee: Employee[] = [
    {name:'Sachin', id:101, salary:3000,dept:'QA',isActive:true, address:{city:'Harihar',pincode:577601}},
    {name:'Raj', id:105, salary:4000,dept:'SDET',isActive:false, address:{city:'Pune',pincode:566863}}
]

employee.forEach(data=>console.log(data))
