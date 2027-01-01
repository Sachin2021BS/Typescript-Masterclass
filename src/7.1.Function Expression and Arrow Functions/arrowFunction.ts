const example1 = ():void=>console.log('Hello')

example1()

const example2 = (name:string):void =>console.log('Hello',name)
example2('Sachin')

const example3 = (input:number):number => input*10
let result =example3(50)
console.log(result);
