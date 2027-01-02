import { Developer } from "./Developer.js";
import { Employee } from "./Employee.js";
import { Manager } from "./Manager.js";


const dev1 = new Developer(101, 'Virat', 3500, ['JS','Java', 'TS'])
console.log(dev1);

dev1.name = 'kholi'
console.log(dev1.name);
dev1.printDetials()
console.log("Calculate Bonus for Developer");
console.log( dev1.claculateBonus());

const manager = new Manager(111, 'Raj',7000, 10)
console.log(manager);
manager.name = 'Raj Kumar'
manager.salary = 10000
manager.id = 99
console.log(manager.name);
console.log(manager.id);
console.log(manager.salary);
manager.printDetials()
console.log("Calculate Bonus for Manager");
console.log( manager.claculateBonus());

// console.log("*".repeat(20));

// console.log(dev1 instanceof Employee);
// console.log(dev1 instanceof Manager);

// console.log(manager instanceof Employee);
// console.log(manager instanceof Developer);





