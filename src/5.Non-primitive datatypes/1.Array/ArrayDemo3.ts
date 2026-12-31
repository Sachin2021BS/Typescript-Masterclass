// use Array as return type as well as parameter

console.log("Array as Parameter");

let empId : number[] =[101, 102, 104]

function displayEmpId(arr:number[]){
    arr.forEach(data=>console.log(data))
}

displayEmpId(empId)

console.log("Array as Return type");

function getEmployeeId(){
    const empId : number[] =[501, 502, 503]
    return empId 
}

const x =getEmployeeId();
console.log(x);

