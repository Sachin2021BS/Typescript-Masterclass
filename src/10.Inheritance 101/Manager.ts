import { Employee } from "./Employee.js"

class Manager extends Employee{
   
    private _teamSize: number

    constructor(id: number, name: string, salary: number, teamSize: number){
       super(id, name, salary)
        this._teamSize = teamSize
    }

    public get teamSize():number {
        return this._teamSize
    }

    public set teamSize(teamSize: number){
        this._teamSize = teamSize
    }

    printDetials():void{
        super.printDetials()
        console.log('Manager Team Size'.toUpperCase(),this._teamSize);
        
    }

    public claculateBonus(): number {
        return this.salary*0.20
    }
}

export {
    Manager
}