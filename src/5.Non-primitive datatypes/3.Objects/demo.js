// Object literal in JS

const user = {
    name: 'Sachin',
    age: 29,
    salary: 3000,
    isActive: true
}

console.log(user.name);
console.log(user.age);
console.log(user.salary);
console.log(user.isActive);

// Destructing for object in JS

const {name, age, salary, isActive:role} = user;
console.log(name);
console.log(age);
console.log(salary);
console.log(role);



