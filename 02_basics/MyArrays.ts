//this is about how you defines arrays in Type 
// script and how to make types for arrays in type script 


const superHeros: string[] = []
const powers :number[]=[]


superHeros.push("elvish")
powers.push(876)
export{}

type User={
    name:string,
    isActive:true

}

const allUsers :User[]= []

const MLmodels : number[][] = [
    [255,255,255],
    []
]

allUsers.push({name:"princz",isActive:true})