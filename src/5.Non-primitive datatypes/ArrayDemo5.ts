// Ready only array - add readyonly attribute

let data:readonly number[] =[10, 20, 40]
console.log(data);
//data.push(30) // this doesn't work

data.map((value)=>{
    console.log(value*2); // this doesn't work
    
})

