// Type Aliasing for object as parameter and return type 

type Employee = {
    name: string,
    id: number,
    salary: number,
    isActive: boolean
}

function printEmployeeInfo(emp:Employee = {name: 'Sachin',id: 101,salary: 3000,isActive: true}){
  console.log(emp.name);
  console.log(emp.id);
  console.log(emp.salary);
  console.log(emp.isActive);
  
}

function createEmployee():Employee{
    return {name: 'Sachin',id: 101,salary: 3000,isActive: true}
}

printEmployeeInfo()
let x = createEmployee()
console.log(x);


