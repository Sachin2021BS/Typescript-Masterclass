function printInfo(data:Error | Date){
    if (data instanceof Error) {
        console.log('Error message is', data.message);
    } else if(data instanceof Date){
        console.log('Date is', data.toISOString());
    }
}

printInfo(new Error('Something went wrong'));
printInfo(new Date())