import { Employee } from "./Employee.js"

class Developer extends Employee{

    private _skills: string[]

    constructor(id: number, name: string, salary: number, skills: string[]){
       super(id, name, salary)
        this._skills = skills
    }
    
    printDetials():void{
        console.log('Developer Information'.toUpperCase());
        console.log('Developer Name'.toUpperCase(), this.name);
        console.log('Developer Name'.toUpperCase(), this.id);
        console.log('Developer Name'.toUpperCase(), this.salary);
        console.log('Developer Skills'.toUpperCase(),this._skills);
        
    }
}

export {
    Developer
}