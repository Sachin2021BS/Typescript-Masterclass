// Nested Interface
type CityName = 'Bengaluru' | 'Mumbai'

interface Address {
    city: CityName,
    pincode: string
}

interface Employee {
    name: string,
    address: Address
}

const e1: Employee = {
    name: 'Sachin',
    address: {
        city:"Bengaluru",
        pincode: '561383'
    }
}

console.log(e1);
