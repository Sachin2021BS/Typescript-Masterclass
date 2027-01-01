function printTags(tags: string | string[]){
    if (Array.isArray(tags)) {
        tags.forEach(tag=>{
            console.log(tag.toUpperCase()); 
        })
    } else {
        console.log(tags.toUpperCase());
        
    }
}

printTags(['somke', 'sanity', 'e2e'])
printTags('ui')