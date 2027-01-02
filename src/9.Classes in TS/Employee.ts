class Emp {
    private _id: number
    private _name : string
    private _salary: number

    constructor(id: number, name: string, salary: number){
        this._id = id
        this._name = name
        this._salary = salary
    }

    getId():number{
        return this._id;
    }

    setId(id:number):void{
        this._id = id
    }

    get name():string{
        return this._name
    }

    public set name(name: string){
        this._name = name
    }
    
     printUserDetails():void{
        console.log('Employee Information'.toUpperCase());
        console.log('Employee name'.toUpperCase(),this._name);
        console.log('Employee ID'.toUpperCase(),this._id);
        console.log('Employee salary'.toUpperCase(),this._salary);
    }

    calculateAnnualSalary():number{
        return this._salary*12
    }
}

export {
    Emp
}