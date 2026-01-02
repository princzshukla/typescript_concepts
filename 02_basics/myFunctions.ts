function addTwo(num:number){
    return num + 2;
}

function getUpper(val:string){
    return val.toUpperCase()

}

function signUpUser(name:string,email:string,ispaid:boolean){}


signUpUser("princz","a@bc",true)

let loginUser = (name:string,email:string,islogin:boolean = false)=>{

}
// when we use false in after declar datatype is used when
//  we not fillt he valuse of any datatype so it not show
//  error when use false after the data type declear
 loginUser("princz","a@bc")

getUpper("string")



addTwo(8)

const parleg =(num:number)=>{
    return num+1

}
console.log( parleg(2)
)
const heros = ["thor","spiderman","superman"]

const words = heros.map((hero):string =>{
    return `hero is ${hero}`

})
console.log(words)

function consoleError(errMsg:string):void{
    console.log(errMsg)

}

//some function never return a value so 
// then we use never for them 
function errorHandler(errMsg : string):never{
    throw new Error(errMsg)


}

const numbers = [1,2,3,4,5]

const result = numbers.map((number)=>{
    return number*number
})
console.log(result)

const filter = numbers.filter(numbe => numbe> numbe*2)
console.log(filter)
export{}