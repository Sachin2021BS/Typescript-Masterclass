const calculateSalary = function (basicSalary:number, bonus:number):number {
    const total = basicSalary + bonus
    console.log(`Total Salary is ${total}`);
    return total
}

let result =calculateSalary(5000, 1000);
console.log(result);

