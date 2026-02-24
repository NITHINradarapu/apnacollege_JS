// this keyword in js
// const student = {
//     name : "Nithin",
//     age : 19,
//     gender : "male",
//     eng : 99,
//     mat : 99,
//     phy : 99,
//     getAvg() {
//         let avg = (this.eng+this.mat+this.phy) / 3;
//         console.log(avg);
//     }
// }


// arrow functions
// const sum = (a,b) =>{
//     console.log(a+b);
// }


// implicit return
// const mul = (a,b) =>(
//     a*b
// );


// set timeout
// console.log("hii !!!");
// setTimeout (() => {
//     console.log("Apna College");
// },4000);

// console.log("Welcome");


// // set interval
// setInterval(() => {
//     console.log("Apna college");
// }, 2000);


// practice question
// arrow function to return the square of the number n,
// let sq = (n) =>{
//     return n*n
// } 


// print hello world 5 times at a interval of 2seconds
// let id =  setInterval(() => {
//     console.log("Hello World");
// },2000);


// setTimeout(() => {
//     clearInterval(id);
// },10000);


// arrow function named arrayAverage 
// const arrayAverage = (arr) => {
//     let total = 0;
//     for(let number of arr){
//         total += number;
//     }
//     return total / arr.length;

// };

// let arr=[1,2,3,4,5];
// console.log(arrayAverage(arr));


// even arrow function

let num = 4;
const isEven = (num) => num %2 == 0;