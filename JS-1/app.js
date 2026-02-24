// console.log("Hii JavaScript");
// console.log("My name is Nithin");
// let a = 5;
// let b = 10;
// console.log("Sum is",a+b);

// console.log(`The sum of ${a} and ${b} is ${a+b}.`);

// let age = 18;
// console.log(age>=18);

// console.log(5=='5');

// console.log(5==='5');

//practice question
// let signal = "red";
// if(signal === "red"){
//     console.log("STOP");
// }
// if(signal=== "yellow"){
//     console.log("WAIT");
// }
// if(signal === "green"){
//     console.log("GO");
// }

//practice question
// popcorn size
// let size = "L";
// if(size==="XL"){
//     console.log("250 RS");
// }else if(size === "L"){
//     console.log("200 RS");
// }else if(size === "M"){
//     console.log("100 RS");
// }else{
//     console.log("50 RS");
// }


//nested if-else
// let marks = 99;
// if(marks > 50){
//     console.log("PASS");
//     if(marks>=90){
//         console.log("Outstanding");
//     }else{
//         console.log("A")
//     }
// }else{
//     console.log("Better luck next time");
// }

//practice question
// good string
// let str = "applee";
// if(str.startsWith('a') && str.length>3){
//     console.log("Good string");
// }else{
//     console.log("Bad String");
// }

//practice quesion
// let num = 12;
// if((num%3===0) && ((num+1===15)|| (num-1 === 11))){
//     console.log("SAFE");
// }
// else{
//     console.log("UNSAFE");
// }

// //truthy & falsy
// if(2){
//     console.log("true");
// }else{
//     console.log("false");
// }

//switch statement
// let color = "blue";
// switch(color){
//     case "red":
//         console.log("STOP !!!");
//         break;
//     case "yellow":
//         console.log("WAIT ");
//         break;
//     case "green":
//         console.log("GOooo !!!");
//         break;
//     default:
//         console.log("NO traffic light");
// }

// console.log("Switch stt out ");

//practice question
//using switch stt and print day of the week
// let day = 4;
// switch(day){
//     case 1:
//         console.log("MONDAY");
//         break;
//     case 2:
//         console.log("TUESDAY");
//         break;
//     case 3:
//         console.log("WEDNESDAY");
//         break;
//     case 4:
//         console.log("THURSDAY");
//         break;
//     case 5:
//         console.log("FRIDAY");
//         break;
//     case 6:
//         console.log("SATURDAY");
//         break;
//     case 7:
//         console.log("SUNDAY");
//         break;
//     default:
//         console.log("DAY ur searching for is not yet discovered");
        
// }

//Alerts !!!
//alert("something is wrong");

//Error message
//console.error("there is an error");

//warn
//console.warn("this is a warning message"); 

//PROMPTS -- user input
// let firstName = prompt("Enter your name");
// console.log(`hi ${firstName}`);

//practice question 1
//Create a number variable num with some value.Now,print“good”if the number is divisible by 10 and print “bad” if it is not.

// let n = 10;
// if(n%10==0){
//     console.log("good");
// }else{
//     console.log("bad");
// }

//practice question 2
// let fullName = prompt("enter your name");
// let age1 = prompt('enter your age');
// console.log(`${fullName} is ${age1} years old`);

// largest of three numbers
// let n1 = 3;
// let n2 = 2;
// let n3 = 1;
// if(n1>n2 && n1>n3){
//     console.log(n1+" is greatest");
// }else if(n2>n1 && n2>n3){
//     console.log(n2+" is greatest");
// }else{
//     console.log(n1+" is greatest");
// }

// program to check if last two digits are same or not

let n4 = 32;
let n5 = 47852;
if((n4%10) == (n5%10)){
    console.log("both have last digits as same");
}else{
    console.log("both dont have same last digits");
}
