// ? Primitive Datatypes

/*
    string
    number
    boolean
    biginit
    symbol
*/

// string - whenever i want to store text value
/*
    'Sachin'
    "Sachin"
    `Sachin`
    `Hello, how was your day
    Have a nice day` -- Template literal
*/

let empName : string = 'Sachin'
empName + 'BS'

console.log(empName);

let empID: number = 101
let empAddress = `
${empName}
2nd main, 
4th cross Harihar
`
console.log(empID);
console.log(empAddress);

/*
Number - whole number including decimals 
*/

let total : number = 300;
total = 10.99;
console.log(total);

// boolean
let isActive : boolean = false;
 if (isActive) {
    console.log('Active.. user');
 } else {
    console.log('Not Active');
    
 }

 // bigint

 let n: number = Number.MIN_SAFE_INTEGER; // 64 bit floating value

 let empAccountnumber : bigint = 9007199254740991n;
 console.log(empAccountnumber);


 // symbol - symbols are always unquie

 let employeeID= Symbol(empID)
 let employeeID2= Symbol(empID)

 console.log('Employee ID: ', employeeID); // both employeeID and employeeID2 are not equals
 console.log('Employee ID: ', employeeID2);

 if (employeeID === employeeID2) {
    console.log('Symbols are equal');
 } else {
    console.log('Symbols are not equal');
 }
 



