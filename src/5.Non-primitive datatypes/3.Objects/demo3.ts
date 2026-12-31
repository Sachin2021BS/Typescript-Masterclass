// NESTING OF OBJECT

const empData : {
    name: string,
    address: {
        city: string,
        state: string,
        pincode: number
    }
} = {
    name: 'Sachin',
    address: {
        city: 'Harihar',
        state: 'Karnataka',
        pincode: 577601
    }
}

console.log(empData);
