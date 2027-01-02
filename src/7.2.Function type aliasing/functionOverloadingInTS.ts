// signature for the function

function add(n1:number,n2:number):number;
function add(s1:string,s2:string):string;

function add(a:number|string, b:number|string):number|string {
    if(typeof a === 'number' && typeof b === 'number'){
        return a+b
    } else if(typeof a === 'string' && typeof b === 'string'){
        return a+b
    } else {
        throw new Error('Invalid Parameter!')
    }
}

const total = add(10,20)
const result = add('Sachin','BS')
console.log(total);
console.log(result);



