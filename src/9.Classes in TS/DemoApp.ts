import { Emp } from "./Employee.js";

const e1:Emp = new Emp(101,'Sachin',4500)
console.log(e1);
e1.printUserDetails()
const annualSalary = e1.calculateAnnualSalary()
console.log('Annual Salry is ',annualSalary);

const data = e1.getId()
console.log(data);

e1.name = 'Ronaldo'
console.log(e1.name);



