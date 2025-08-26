/*const str ="     Hello      ";
let trimmedStr=str.trim();
console.log(trimmedStr);*/

/*const person={
    firstName:"John",
    lastName:"doe",

    //Getter

    get fullName(){
        return '$ {this.firstName} $ {this.lastName}';

    },
    //setter
    set fullName(name){
        let parts=name.split("");
        this.firstName =parts[0];
        this.lastName =parts[1];
    }
    

};
console.log(person.fullName); // "John Doe"

person.fullName = "Jane Smith";
console.log(person.firstName); // "Jane"
console.log(person.lastName);  // "Smith"*/

/*const multilineString = "This is a multiline string \
using the backslash to escape line breaks\
in JavaScript ES5.";
console.log(multilineString);*/


/*const numbers = [1, 2, 3];
const copiedNumbers = [...numbers];

console.log(copiedNumbers); // [1, 2, 3]*/

/*const arr1 =[1,2];
const arr2 =[1,2];

const mergedArray=[...arr1,...arr2];
console.log(mergedArray);

const[first,second,...remaining]=[10,20,30,40,50];
console.log(first);

const name = "Alice";
const greeting = `Hello, ${name}!`;

console.log(greeting); // Output: Hello, Alice!*/

/*const numbers =[10,20,30];
//Extracting values
const[a,b,c] =numbers;

console.log(a);
console.log(b);
console.log(c);

const values = [1, 2, 3, 4, 5];

const [first, , third] = values;

console.log(first); // 1
console.log(third); // 3*/

const nums = [10, 20, 30, 40, 50];

const [first, second, ...remaining] = nums;

console.log(first); // 10
console.log(second); // 20
console.log(remaining); // [30, 40, 50]

const person = { name: "Alice", age: 25, city: "New York" };

const { name, age, city } = person;

console.log(name); // Alice
console.log(age); // 25
console.log(city); // New York

const user = { username: "john_doe", email: "john@example.com" };

const { username: userName, email: userEmail } = user;

console.log(userName); // john_doe
console.log(userEmail); // john@example.com