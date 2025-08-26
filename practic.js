/*let temperature = 25; // You can change this value to test different conditions

if (temperature < 0) {
    console.log("It's freezing outside.");
} else if (temperature >= 0 && temperature <= 20) {
    console.log("The weather is cool.");
} else if (temperature >= 21 && temperature <= 30) {
    console.log("The weather is warm.");
} else {
    console.log("It's hot outside.");
}*/

/*let temperature =30;

if (temperature < 0){
    console.log("freesing");
}else if (temperature >=0 && temperature <= 50){
    console.log ("cool");
} else {
    console.log("hot");
}*/

// program for a simple calculator
/*let num1 = parseFloat(prompt('Enter the first number:'));
let num2 = parseFloat(prompt('Enter the second number:'));
let operator = prompt('Enter the operator (+, -, *, /):');
let result;

switch (operator) {
  case '+':
    result = num1 + num2;
    break;
  case '-':
    result = num1 - num2;
    break;
  case '*':
    result = num1 * num2;
    break;
  case '/':
    result = num1 / num2;
    break;
  default:
    console.log('Invalid operator');
}

console.log(`The result of ${num1} ${operator} ${num2} is ${result}`);*/

/*let dayOfWeek = 'Tuesday';

switch (dayOfWeek) {
  case 'Monday':
  case 'Tuesday':
  case 'Wednesday':
  case 'Thursday':
  case 'Friday':
    console.log('It is a weekday');
    break;
  case 'Saturday':
  case 'Sunday':
    console.log('It is a weekend');
    break;
  default:
    console.log('Invalid day of the week');
}*/
/*let i = 1;

do {
  console.log(i);
  i++;
} while (i <= 5);*/

/*for (var y = 4; y <= 5; y++)
{ document.write("The value of y is: " + y + ""); }*/
/*functioncomparing() {
    int x=9; 
    char y=9;
     if(x==y) return true; else return false; } */
/*var a = 10;
do { a += 1; console.log(a); } while (a < 5);*/

/*console.log("5" * "2");

function range(length) { a = 5; for (i = 0; i < length; i++) { console.log(a); } } range(3);

console.log(5 & 3);*/

/*var grade='E'; 
var result; switch(grade) { case 'A': result+="10"; case 'B': result+=" 9"; case 'C': result+=" 8"; default: result+=" 0"; } document.write(result);*/
/*console.log(typeof (5 + "3"));

console.log(parseInt("123Hello"));
console.log(parseInt("Hello123"));

 const arr = [10, 20, 30]; 
 let result = 0; function myFunction(value, index, array) { result += value; } 
 arr.forEach(myFunction); console.log("Result: ", result)

 const obj1 = {first: 20, second: 30, first: 50}; console.log(obj1);

  int a=0; 
  for(a; a<5; a++); 
  console.log(a);*/

  var myArray = [1, 2, 3, 4, 5]; 
  var newArray = myArray.slice(2, 4); 
  console.log(newArray);

function solve(arr, rotations){

if(rotations == 0) return arr;

for(let i = 0; i < rotations; i++){

let element = arr.pop();

arr.unshift(element);

}

return arr;

}

console.log(solve([1, 2, 3, 4, 5], 2));

const object1 = { property1: 20 }; 
console.log(Object.is(object1));

var tensquared = (function(x) {return x*x;}(10));

