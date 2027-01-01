 function formatEmpId(empId: number | string){
    if (typeof empId === 'string') {
        console.log(empId.toUpperCase());
    }else if (typeof empId === 'number') {
        console.log(`EMP-${empId}`);
    }
 }

 formatEmpId('emp-101')
 formatEmpId(101)