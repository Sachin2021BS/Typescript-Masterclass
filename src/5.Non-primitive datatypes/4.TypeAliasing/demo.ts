// Type Aliasing is the feature in TS, we can't find in other langauge

type Address = {
    city: string,
    pincode: number
}

type Employee = {
    name: string,
    readonly id: number,
    salary: number,
    dept: string,
    isActive?: boolean
    address: Address
}

const emp: Employee = {
    name: 'Sachin',
    id: 101,
    salary: 3000,
    dept: 'QA',
    isActive: true,
    address: {
        city: 'Harihar',
        pincode: 577601
    }
}

const emp1: Employee = {
    name: 'Raj',
    id: 105,
    salary: 6000,
    dept: 'Devops',
    isActive: true,
    address: {
        city: 'Bengaluru',
        pincode: 566683
    }
}