"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var greeting = "helloworld";
console.log(greeting);
// number 
var userId = 64732147374.32434;
userId.toFixed();
// boolean
var isUserLogin = true;
// any is when you use some function without define 
// any type and in this case it accept value data variable so
//  it may break the strictness of typescript so
//  then we use to define data typr on it 
var hero;
function gethero() {
    return "string";
}
hero = gethero();
