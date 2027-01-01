function printInfo(name: string | null){
    if (name!=null && typeof name === 'string') {
        console.log('Hi',name);
    } else {
        console.log('Name is null');
        
    }
}

printInfo('Sachin')
printInfo(null)

function printToken(token: string | undefined){
       if (token!=undefined && typeof token === 'string') {
        console.log('Hi',token);
    } else {
        console.log('Name is null');
        
    }
}

let token1 = 'Token-123'
let token2 = undefined

printToken(token1)
printToken(token2)