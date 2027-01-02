class Employee {
    id
    name
    salary

    constructor(id,name,salary){
        this.id = id
        this.name = name
        this.salary = salary
        Object.preventExtensions(this)
    }

    printUserDetails(){
        console.log('Employee Information'.toUpperCase());
        console.log('Employee name'.toUpperCase(),this.name);
        console.log('Employee ID'.toUpperCase(),this.id);
        console.log('Employee salary'.toUpperCase(),this.salary);
    }
}

export {
    Employee
}