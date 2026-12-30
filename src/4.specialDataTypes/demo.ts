// Special DataTypes
// whenever we are using null and undefiend we will use '|' operator
// 1. null -- you have intensionally given this value


let managerId : number | null = null
console.log(managerId);

managerId = 104
console.log(`The Manager ID is set to ${managerId}`);


let employeeExitDate : null | string = null
console.log(`The Employee exist Date is ${employeeExitDate}`);

// 2. undefiend - create avariable but value is not set

let empEmergencyContact : undefined | string;
console.log(empEmergencyContact);

// 3. any - whenever your using any your restricing type saftey feature of TS - it is bad practice of using any

let x : any;
console.log(x);

// 4. unknown - In order to have type saftey instead of using any you can use unkown
// In unknown we should do explicit type check
let empName : unknown;

empName = 'Sachin'
empName = 101
empName = true
if (typeof empName === 'string') {
    console.log(empName.toUpperCase());
} else {
    if (typeof empName === 'number') {
      console.log(empName*2);  
    }
}

// 5. void - it is used on function and it is used for return type

function empInfo():void{
    console.log(empName);
    console.log(empEmergencyContact);
    console.log(employeeExitDate);
}

empInfo()

// never - it doesn't work for function . never indicates this function will never work normally

function empData() : never{
    throw new Error('Hello Employee had error')    
}









