/*var grade = 'A'; 
var result = "";

switch (grade) { 
    case 'A': 
        result += "10"; 
        break; 
    case 'B': 
        result += " 9";
        break; 
    case 'C': 
        result += " 8";
        break; 
    default: 
        result += " 0"; 
}

console.log(result);*/
/*for (var y = 4; y <= 5; y++)
    { console.log ("The value of y is: " + y + ""); */

 /*var a = Math.max();
  var b = Math.min(); 
  console.log(a); 
  console.log(b);*/


/*const user = {
  name: "Alice",
  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

user.greet(); // Output: Hello, my name is Alice*/

/*{
    let num=2;
    let b="2";
    if(a==b)
return true;
else
return false;
}*/
/*class bank_account{
    #balance;//private property
    constructor (owner,balance)
    {
        this.owner=owner;
        this.#balance=balance
    }
    display()
    {
        console.log("I am the owner",this.owner,this.#balance);
    }
}
let user1=new bank_account("ashi",1000);
//user1.balance=2000;
user1.display();*/
/*console.log("start");
function greet()
{
    console.log("delay of 2 sec");

}*/
/*const user = {
  name: "Alice",
  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

const greetUser = user.greet.bind(user); // `this` is now permanently bound to `user`
setTimeout(greetUser, 1000); // Output: Hello, my name is Alice*/


/*let person = {
    name :"john",
    greet(age){
    console.log(Hello,my name is ${this.name},${this.age});
    }
}
let personbind =person, greet.bind(person,20);
setTimeout(personbind,5000);*/
/*const user = {
  name: "Alice",
  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

const greetUser = user.greet.bind(user); // `this` is now permanently bound to `user`
setTimeout(greetUser, 1000); // Output: Hello, my name is Alice

function introduce(age, city) {
  console.log(`Hi, I'm ${this.name}, ${age} years old from ${city}.`);
}

const person = { name: "Emma" };
introduce.call(person, 30, "London");
// Output: Hi, I'm Emma, 30 years old from London.
const user1 = { name: "Alice" };
const user2 = { name: "Bob" };

function greet() {
  console.log(`Hello, my name is ${this.name}`);
}

greet.call(user1); // Output: Hello, my name is Alice
greet.call(user2); // Output: Hello, my name is Bob

function introduce(age, city) {
  console.log(`Hi, I'm ${this.name}, ${age} years old from ${city}.`);
}

const person = { name: "Sophia" };
introduce.apply(person, [28, "Paris"]);
// Output: Hi, I'm Sophia, 28 years old from Paris.

const obj = {};
console.log(obj.__proto__);
// Inherits from Object.prototype (which has built-in methods like toString())

const obj ={}
console.log()*/

/*function Person(name) {
  this.name = name;
}

// Adding method to the prototype
Person.prototype.greet = function () {
  console.log(`Hello, my name is ${this.name}`);
};

const person1 = new Person("Alice");
const person2 = new Person("Bob");

person1.greet(); // Output: Hello, my name is Alice
person2.greet(); // Output: Hello, my name is Bob

function myFunc(a, b = a) { console.log(a, b); } myFunc(1);
var tensquared = (function(x) {return x*x;}(10));

const obj1 = { property1: 2 }; 
Object.seal(object1); 
obj1.property1 =4; 
console.log(obj1.property1); 
delete obj1.property1; 


var o = new F(); o.constructor === F*/

function person() { this.name = 'rahul'; } 
function obj() { obj.call(this) } obj.prototype = Object.create(person.prototype); const app = new obj(); console.log(app.name); 

var grand_Total=eval("10*10+5"); 

function constfuncs() { var funcs = []; for(var i = 0; i < 10; i++) funcs[i] = function() { return i; }; return funcs; } var funcs = constfuncs(); funcs[5]()