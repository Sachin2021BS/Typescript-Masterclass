// Optional chaining
let empNames : string[] = ['Raj', 'Uday', 'Mohit']

let employee = empNames[20]; // here we have not given type for employee and index doesn't exists,
// so in next console statement we will have that ? whether the type is String or undefined that is why we have ?
console.log(employee?.toUpperCase()); // The ? next to employee nex to it is called Optional chaining
// If the value is neither null or undefined

// Map Function - is used to perform individual operations on the array and those individual element you want to store in new Array
console.log('Map Function example');

const empNamesMapResult = empNames.map((data)=>{
    return data.toUpperCase()
})
console.log(empNames);

console.log(empNamesMapResult);

// Filter function
console.log('Filter Function example');
let empNameSet2 : string[] = ['Raj', 'Uday', 'Rohit', 'Mohit', 'Virat']

let result =empNameSet2.filter((data)=> data.startsWith('R'))
console.log(result);

