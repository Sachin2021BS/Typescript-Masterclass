function throwFailure(message:string){
    throw new Error(message); 
}

try {
    throwFailure('Something went wrong')
} catch (error:any) {
    console.log(error.message);
}
