// All the properties that we are added becomes fix, means you can't add any other
// We will be seeing readonly() and optional '?' property in the objects
const user: {
    readonly id: number
    name: string,
    age: number,
    salary: number,
    isActive: boolean,
    role: string 
    email?: string// optional property ?
} = {
    id: 101,
    name: 'Sachin',
    age: 29,
    salary: 70000,
    isActive: true,
    role: 'SDET',
    email: 'SACHIN.BS@GMAIL.COM'
}

console.log(user.email?.toLowerCase());
//user.id = 102; // this will give error, because this property is ready only, you can't update it
