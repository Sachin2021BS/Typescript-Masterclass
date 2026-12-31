// Array can store Homogeneous value and Heterogeneous values
// Below is the example for Heterogenous values

let empData: (string | number | boolean)[] = ['Jatin',101, true, 3000]
// Here we can store different values of String, number and boolean in any order
// And if you to store any other type it will give error

// ? Tuple

// Here we will give the type and order should be maintained
// Tuple as fixed structure
let empInfo:readonly[name:string, age:number, salary:number, isActive:boolean] =['Sachin', 30,75000, true] // Tuple
// And you can add label next to types 
//empInfo[1]='Raj' // this will give error because ant index we should store only number as we have declared
console.log(empInfo);
console.log(empInfo[0]);
console.log(empInfo[1]);

// Inserting the values using - push()
// you can't use push() for readonly - And tuple are meant to be readonly



