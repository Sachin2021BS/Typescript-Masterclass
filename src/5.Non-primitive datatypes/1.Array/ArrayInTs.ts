// How to create Array in TS

let empName : string[] = ['Sachin', 'Raj', 'Uday']

console.log(empName);
empName.push('Trump')
// empName.push(101); // error 
console.log(empName);

empName.forEach((value)=>
{
    console.log(value.toUpperCase());
    
})

// Remove an element in Array
console.log("*".repeat(20));

let data = empName.pop();
console.log(data);

console.log(empName);

// How to create a Number and Boolean Array
// Number Array
let empId : number[] = [101, 111, 104]

// boolean Array
let empStatus : boolean [] = [true, false, false]

empId.forEach((data)=>{
    console.log(data);
    
})
empStatus.forEach((data)=>{
    console.log(data);
    
})



