const emp = {
    id:101,
    name: 'Sachin',
    printInfo: function(){
        console.log('Hello',this.name,' your ID is ',this.id);
        
    }
}

console.log(emp);
emp.printInfo()
