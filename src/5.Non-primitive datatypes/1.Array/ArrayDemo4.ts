// How to create a copay of an Array

let data : number[] =[1, 2, 3, 4, 5]
let x = data;
console.log(data);
console.log(x);

data.pop()
console.log(data);
console.log(x);

let newArr : number[] =[10, 20, 30, 40]
let y = [...newArr]
console.log(newArr);
console.log(y);
newArr.pop()
console.log(newArr);
console.log(y);



