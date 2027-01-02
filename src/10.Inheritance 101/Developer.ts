import { Employee } from "./Employee.js"

class Developer extends Employee{

    private _skills: string[]

    constructor(id: number, name: string, salary: number, skills: string[]){
       super(id, name, salary)
        this._skills = skills
    }
    
    printDetials():void{
        super.printDetials()
        console.log('Developer Skills'.toUpperCase(),this._skills);
        
    }
    public claculateBonus(): number {
        return this.salary*0.10
    }
}

export {
    Developer
}