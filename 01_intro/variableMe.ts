let greeting: string = "helloworld"

console.log(greeting)
// number 
let userId : number =64732147374.32434
userId.toFixed()
// boolean
let isUserLogin: boolean = true

// any is when you use some function without define 
// any type and in this case it accept value data variable so
//  it may break the strictness of typescript so
//  then we use to define data typr on it 
let hero : string ;

function gethero(){
    return "string"
}

hero = gethero()

export {}