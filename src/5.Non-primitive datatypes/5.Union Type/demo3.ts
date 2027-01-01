// union function as return type

function getEmployee(emp: number|string): string | null{
    if (emp===101) {
        return 'Sachin'
    }
    return null;
}

let name = getEmployee(101); // 'Sachin
let result = getEmployee(105) // null

console.log(name?.toUpperCase());

console.log(result?.toUpperCase());

// using union type in Array
const arr: (string | number)[]=['Sachin', 101, 2000]
console.log(arr);

//We can do union types in objects as well
