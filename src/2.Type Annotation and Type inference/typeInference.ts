let name: string ='Sachin';
let age:number = 29;
let companyName: string = 'TW'

let total = 20; // Type inference
// Looking at the value typescript will decide the type annotation


// For Object we should explicilty mention the type 

// const user: {name:string} ={
//     name: 'Sachin'
// }

// Other way 

type User = {
    name: string,
    id : number
}

const user: User = {
    name:'Sachin',
    id : 101
}

