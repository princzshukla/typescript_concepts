/*type User = {
    name: string,
    email:string,
    isPaid : true
}
// in this case we use type which is used to define the types in single function 
// and you can export it in any functioninsted of defining one by one
function CreateUser(user:User):User{
    return { name: "", email: "", isPaid: true };

}

CreateUser({name:"",email:"",isPaid:true})

export{} */


// here we use readOnly method which didn't allow any 
// changes in the _id any one can't change its value 
//and using ? for that this property is optional if user want
//  to fill it or not it all in his hands because it is optional
type User = {
    name:string
    email:string
    readonly _id:string
    isActive:boolean
    credCardDetail?:number

}

let MyUser:User = {
    name:"p",
    email:"a@abstract",
    _id:"76483246",
    isActive:true,


    
}

type cardNumber ={
    cardnumber:string
}
type cardDate ={
    cardDate:string
}

type cardDetails = cardDate & cardNumber & {
    cardCvv : number
}

MyUser.name ="princz"
//MyUser._id ="87382148"

export{}