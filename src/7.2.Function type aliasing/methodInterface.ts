interface EmployeeData {
    getEmployee(id:number):string,
    deleteEmployee(id:number):boolean
}

const emp:EmployeeData = {
    getEmployee(id) {
        if (id === 101) {
            return 'Employee Name is Sachin'
        } else if (id === 202) {
            return 'Employee Name is Raj'
        } else {
            return 'EMP NOT FOUND!!'
        }
    },
    deleteEmployee(id) {
        if(id === 101) {
            console.log('Employee Deleted Successfully!');
            return true
        } else {
            console.log('Employee Not Found!!');
            return false
        }
            
    },
}

const result = emp.getEmployee(202)
console.log(result);

const result2 = emp.deleteEmployee(202)
console.log(result2);

const result3 = emp.deleteEmployee(101)
console.log(result3);
