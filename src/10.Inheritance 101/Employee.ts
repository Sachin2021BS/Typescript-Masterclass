abstract class Employee {
     private _id: number
    private _name: string
    private _salary: number
    protected x: number = 10 // accessible inside the child class only
    public y:number = 11 // accessible inside both child and other classes

    constructor(id : number, name: string, salary: number){
        this._id = id
        this._name = name
        this._salary = salary
    }

    public get id():number {
        return this._id
    }

    public set id(id:number){
        this._id = id
    }

    public get salary():number {
        return this._salary
    }

    public set salary(salary:number){
        this._salary = salary
    }

    public get name():string {
        return this._name
    }

    public set name(name:string){
        this._name = name
    }

     // Method Overriding - Child class and Parent class have same method
    printDetials():void{
        console.log('Employee Information'.toUpperCase());
        console.log('Employee Name'.toUpperCase(), this.name);
        console.log('Employee Name'.toUpperCase(), this.id);
        console.log('Employee Name'.toUpperCase(), this.salary);
        
    }

    public abstract claculateBonus():number
}

export {
    Employee
}