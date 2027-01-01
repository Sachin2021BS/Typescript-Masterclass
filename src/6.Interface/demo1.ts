interface Person {
    readonly id: number,
    name: string,
    age: number,
    contactNumber: string,
    alternate_contactNumber?: string,
}

const personData: Person = {
    id: 101,
    name: 'Sachin',
    alternate_contactNumber: "92742487238",
    contactNumber: "9380759650",
    age: 29
}

console.log(personData);
