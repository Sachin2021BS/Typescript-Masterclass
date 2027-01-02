type Calculator=(n1:number, n2:number)=>number

const addition = function (n1:number, n2:number):number {
    return n1+n2
}

const add:Calculator = (a,b)=>a+b

const result=add(10,20)
console.log(result);
