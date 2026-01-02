"use strict";
/*class User {
    public email:string
    name:string
   private readonly city:string = ""

    constructor(email:string,name:string)
    {
        this.email = email
        this.name = name
        this.city

    }
}
const prince =new User("princz@pp","prince")
//prince.city
*/
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    email;
    name;
    userId;
    city = "jaipur";
    constructor(email, name, userId) {
        this.email = email;
        this.name = name;
        this.userId = userId;
    }
}
const prince = new User("a@ac", "prince", "7394");
prince.name = "ewuewq";
//# sourceMappingURL=index.js.map