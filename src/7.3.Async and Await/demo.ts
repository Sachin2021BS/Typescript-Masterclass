async function demo():Promise<string>{
    return 'Hello'
}
const result =await demo();
console.log(result);

interface Employee {
    name: string,
    age: number,
    id: number
}

async function getEmployee():Promise<Employee>{
    const emp:Employee = {
        name: 'Sachin',
        age:29,
        id: 101
    }
    return emp;
}

async function geAlltEmployee():Promise<Employee[]>{
    const emp:Employee[] = [
        {
        name: 'Sachin',
        age:29,
        id: 101
         },
         {
        name: 'Raj',
        age:35,
        id: 103
    },
    {
        name: 'Uday',
        age:39,
        id: 201
    }
]
    return emp;
}

const data:Employee = await getEmployee();
console.log(data);

const empData:Employee[] = await geAlltEmployee()
console.log(empData);


