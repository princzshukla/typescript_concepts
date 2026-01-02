interface User {
     readonly dbId:number
    name:string
    email:string
    userId:number
    googleId? :string
    startTrai():string
    getCoupon(couponname: string,value:number):number
}
   interface User {
    fullname:string

}

interface Admin extends User {
    role: "admin"|"user"|"owner"
}

 const prince :Admin ={dbId:22,
    name:"princz",
    email:"a@abc",
    userId:34,
    fullname:"prince shukla",
    role:"admin",
    startTrai:()=>{
        return "trail started"
    },
    getCoupon:(name:"princz", off: 20)=>{
        return 10

    }

    


}

export{}