// Combining is allowed in interface, means 2 interface can have same name

type Role = 'QA' | "DEV" | 'DEVOPS'

interface Employee {
    name: string,
    salary: number,
    role: Role,
    printEmpInfo():string
}
// interface Employee { 
//     skills: string
// }

const e: Employee = {
    name: 'Sachin',
    salary: 4500,
    role: "DEV",
    printEmpInfo(){
        return `Employee Name: ${this.name} \n EMployee Salary: ${this.salary} \n Employee Role: ${this.role}`
    }
}

function printEmpData(emp:Employee){
    console.log('Employee data'.toUpperCase());
    console.log(emp.name);
    console.log(emp.salary);
    console.log(emp.role);
    emp.printEmpInfo()
}

printEmpData(e)
console.log("*".repeat(20));


function createEmp(): Employee{
    return {
    name: 'Raj',
    salary: 5700,
    role: "QA",
    printEmpInfo():string{
        return `Employee Name: ${this.name} \n EMployee Salary: ${this.salary} \n Employee Role: ${this.role}`
    }
}
}

const e2:Employee = createEmp()
console.log(e2.printEmpInfo());
