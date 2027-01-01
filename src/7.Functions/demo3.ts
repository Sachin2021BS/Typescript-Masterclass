// Optional parameter

function empInfo(name:string, desgination?:string):void{
    console.log('Employee Name:',name);
    if (desgination!= undefined) {
         console.log('Employee Desgination:',desgination);
    }
   
}

empInfo('Sachin')
empInfo('Sachin','QA')