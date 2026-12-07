//  Primitive

//  7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof heros);
console.log(typeof myObj);
console.log(typeof myFunction);


//stack(primitive), heap(non-primitive)
let myYoutubeName="goel9920dotcom"
let anotherName=myYoutubeName
anotherName="manish goel"
console.log(myYoutubeName)
console.log(anotherName)

let userOne={
    email:"goel9920@gmail.com",
    upi:"goel9920@hdfc"
}
let userTwo=userOne
userTwo.email="goel9922@gmai.com"
console.log(userOne.email)
console.log(userTwo.email)