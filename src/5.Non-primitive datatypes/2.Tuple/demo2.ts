// How to create an optional element
// optional values are stored using ? symbol
// And it should be the last one - you can't store optional element at begining
let empInfo: readonly[name:string, age?:number]=['Sachin']
// Optional fields without the labels
let empInfo2: readonly[string, number?]=['Sachin']

let empInfo3:readonly[string?,number?]=[]

// Rest of the elements

let empInfo4:readonly[string, number, ...string[]]=['Sachin',30,'JS', 'TS','PW']
console.log(empInfo4[0]);
console.log(empInfo4[1]);
console.log(empInfo4[2]);
console.log(empInfo4[3]);
console.log(empInfo4[4]);

// Destructing in tuple

let [empID, age, skill1, skill2, sikll3] = empInfo4
console.log(empID);
console.log(age);
console.log(skill1);
console.log(skill2);
console.log(sikll3);


