function identityOne(val: number | string): number | string {
  return val;
}

function identityTwo(val: any): any {
  return val;
}

function identityThree<type>(val: type): type {
  return val;
}

function identityFour<t>(val: t): t {
  return val;
}

interface bottle {
    brand :string
    type:number
}

//identityFour<bottle>({})

function getSearchProducts<T>(products: T[]): T {
  // do some database operations
  const myIndex = 3;
  return products[myIndex]!;



}

const getMoreSearchProducts=<t>(products:t[]):t=>{
    const product = 44
    return products[product]!;
}

interface Database {
  connection: string;
  username: string;
  password: string;
}

function anotherFunction<T, U extends Database>(valOne: T, valTwo: U): object {
  return {
    valOne,
    valTwo,
  };
}

// anotherFunction(3, {})

interface Quiz {
  name: string;
  type: string;
}

interface Course {
  name: string;
  author: string;
  subject: string;
}

class Sellable<T> {
  public cart: T[] = [];

  addToCart(product: T) {
    this.cart.push(product);
  }
}
