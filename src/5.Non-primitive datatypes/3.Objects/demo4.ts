function printEmpInfo(employee: {name: string,id: number,salary: number}){
    let {name, id, salary} = employee;
    console.log(name);
    console.log(id);
    console.log(salary);
}

const x:{
    name: string,
    id: number,
    salary: number
} = {
    name: 'Sachin',
    id: 101,
    salary: 3000
}

printEmpInfo(x)


function createEmployee():{
    name: string,
    id: number, 
    salary: number,
    isActive: boolean}{

    const e = {
        name: 'Sachin',
        id: 101,
        salary: 3000,
        isActive: true
    }
    return e;
}

let empData = createEmployee();
console.log(empData);
console.log(empData.name);
console.log(empData.id);
console.log(empData.salary);
console.log(empData.isActive);




