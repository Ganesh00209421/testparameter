/*var a= 0; 
var b = 0; 
while (a < 3) 
{ a++; b += a; console.log(b); }*/

/*var x = "100"; 
var y = +"10"; 
var z = x - y; 
console.log(z);*/
/*const targetObj = { name: "John" };
const sourceObj = { age: 30 };
Object.assign(targetObj, sourceObj);

console.log(targetObj);*/
/*function greet(){

    console.log("hello world")
}
greet();*/

/*function add(num1,num2=10)
{
    console.log("Addition :",num1+num2);

}
add(5);

function multiply(num){
    return num*num;
    
}
var answer=multiply(9);
console.log(answer);
console.log(multiply(9));

function multiply(num){
    console.log("before return");
    return num*num;
    console.log("after return")
    
}
var answer=multiply(9);
console.log(answer);
console.log(multiply(9));

var result = function (num1,num2) {return num1+num2};
console.log (result(4,5));

//Arrow function
var result1 = function (num1,num2) {return (num1*num2)};
console.log (result1(4,5));

//Immediately invoked function expression (IIFE)
(Function(){

})

//Callstack function
function main() {
    console.log('task starting');
    task ();
    console.log('task complete');
}
main();*/
var grade = 'B'; 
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

document.write(result);

 
