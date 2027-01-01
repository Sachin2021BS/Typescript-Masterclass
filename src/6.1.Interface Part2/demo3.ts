// Array of object
type Role = 'QA' | "DEV" | 'DEVOPS'

interface Employee {
    name: string,
    salary: number,
    role: Role
}

const empData: Employee[] = [
    {name:'Sachin',salary:3000, role:"DEVOPS"},
    {name:'Raj',salary:12000, role:"QA"},
    {name:'Rohit',salary:6500, role:"DEVOPS"}
]

empData.forEach(data=>console.log(data))