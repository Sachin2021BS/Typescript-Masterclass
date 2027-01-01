type User = {name:string}
type Employee = {name:string, permission:string}

let user:User = {name:'Sachin'}

let emp:Employee = {
    name: 'Raj',
    permission: 'Admin'
}

function employeeInfo(user: Employee | User){
    if ('permission' in user) {
        console.log(user.name);
        console.log(user.permission);
    } else {
        console.log(user.name);
    }
}

employeeInfo(user)
console.log("*".repeat(20));

employeeInfo(emp)