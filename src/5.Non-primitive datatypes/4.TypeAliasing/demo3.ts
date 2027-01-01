// Type Aliasing for function parameter and signature

type calculator = (a:number, b:number)=>number


const add:calculator = (a,b)=>a+b
const sub:calculator = (a,b)=>a-b
const mul:calculator = (a,b)=>a*b
const div:calculator = (a,b)=>a/b