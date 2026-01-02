"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
}
function getUpper(val) {
    return val.toUpperCase();
}
function signUpUser(name, email, ispaid) { }
signUpUser("princz", "a@bc", true);
var loginUser = function (name, email, islogin) {
    if (islogin === void 0) { islogin = false; }
};
// when we use false in after declar datatype is used when
//  we not fillt he valuse of any datatype so it not show
//  error when use false after the data type declear
loginUser("princz", "a@bc");
getUpper("string");
addTwo(8);
var parleg = function (num) {
    return num + 1;
};
console.log(parleg(2));
var heros = ["thor", "spiderman", "superman"];
var words = heros.map(function (hero) {
    return "hero is ".concat(hero);
});
console.log(words);
function consoleError(errMsg) {
    console.log(errMsg);
}
//some function never return a value so 

// then we use never for them 
function errorHandler(errMsg) {
    throw new Error(errMsg);
}
var numbers = [1, 2, 3, 4, 5];
var result = numbers.map(function (number) {
    return number * number;
});
console.log(result);
