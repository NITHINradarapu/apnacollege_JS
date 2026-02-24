// // creating function
// function hello(){
//     console.log("hello");
// }

// // calling funciton
// hello();
// hello();
// hello();


/*----------------------------------------------------------------*/
// function print1to5() {
//     for(let i=1;i<=5;i++){
//         console.log(i);
//     }
// }

// print1to5();


/*----------------------------------------------------------------- */
// practice question
// print poem

// function printPoem(){
//     console.log("Johny Johny Yes Papa Poem is a classic nursery rhyme that promotes the importance of being true and honest. This Poem is the story of Johny, a little boy who gets caught by his father consuming sugar.... Read more at");
// }

// // calling poem
// printPoem();

/**=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
// create a function to roll a dice

// function dice() {
//     let roll = Math.floor(Math.random()*6)+1;
//     console.log(roll);
// }

// // calling function
// dice();


/**------------------------------------------------------------------- */
// functions with arguements
// function person(name){
//     console.log(`Hii ${name}`);
// }

// person("Nithin");


/**------------------------------------------------------------------------ */
//function to print the average of three numbers
// function averageOfnum(a, b, c){
//     console.log((a+b+c)/3);
// }

// averageOfnum(1,2,3);

/**----------------------------------------------------------------------- */
// create a function to print the multiplication table of a number
// function table(n){
//     for(let i=1;i<=10;i++){
//         console.log(`5 * ${i} = ${5*i}`);
//     }
// }

// table(5);


/**-------------------------------------------------------------------- */
// return keyword
// function add(a,b){
//     return a+b;
// }
// console.log(add(4,5));
// console.log(add(add(1,2),3));


/**--------------------------------------------------------------------- */
// create a function to return the sum of numbers form  1 to n;
// function sum1Ton(n){
//     return (n*(n-1))/2;
// }
// console.log(sum1Ton(6));



/**--------------------------------------------------------------------- */
// create a function to return the concatenated array of string
// let arr = ["hi","hello","bye","!"];
// function conc(arr){
//     let res = "";
//     for(let i=0;i<arr.length;i++){
//         res+=arr[i];
//     }
//     return res;
// }


// practice question
// let greet = "hello";
// function changeGreet() {
//     let greet = "namaste";
//     console.log(greet);
//     function innerGreet(){
//         console.log(greet);
//     }
// }

// console.log(greet);
// changeGreet();

// function with expressions
// let sum = function(a,b){
//     return a+b;
// }

/**------------------------------------------------------------------------- */
// higher order functions
// function multipleGreet(func , n){
//     for(let i=1;i<=n;i++){
//         func();
//     }
// }

// let greet = function() {
//    console.log("hello"); 
// }

// multipleGreet(greet, 2);


/**---------------------------------------------------------------------------- */
// oddoreven func
// function oddOrEvenFactory(request){
//     if(request == "odd"){
//         let odd = function(n){
//             console.log(!(n%2==0));
//         }
//     }else if(request == "even"){
//         let even = function(n){
//             console.log(n%2==0);
//         }
//     }else{
//         console.log("wrong request");
//     }
// }

// let request = "even";



/**---------------------------------------------------------------------------- */
// methods
// calculator
// const calculator = {
//     add: function(a,b){
//         return a+b;
//     },
//     sub: function(a,b){
//         return a-b;
//     },
//     mul: function(a,b){
//         return a*b;
//     }
// };



/**------------------------------------------------------------------------------ */
// functoin to return array elements larger than a number
// let arr = [0,1,2,3,4,7,3,6,5,4,9,7];
// let num = 5;
// function getElements(arr,num){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>num){
//             console.log(arr[i]);
//         }
//     }
// }

// getElements(arr,num);

/**------------------------------------------------------------------------------ */
// fucntion to retunr unique characters

// let str = "abcdabcdefgh";
// function uniqurString(str){
//     let ans ="";
//     for(let i=0;i<str.length;i++){
//         let currChar = str[i];
//         if(ans.indexOf(currChar) == -1){
//             ans+=currChar;
//         }
//     }
//     return ans;
// }

// uniqurString(str);