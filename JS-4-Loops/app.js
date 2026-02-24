//for loops
// //forward
// for(let i=1;i<=5;i++){
//     console.log(i);
// }

//backward
// for(let i=5;i>=1;i--){
//     console.log(i);
// }
// console.log("exit");

//print odd numbers form (1 to 15)
//console.log("odd numbers");
// for(let i=1;i<=15;i+=2){
//     console.log(i);
// }

//print all even numbers from (2 to 10)
// console.log("even numbers");
// for(let i=2;i<=10;i+=2){
//     console.log(i);
// }

//multiplication table of 5
// for(let i=1;i<=10;i++){
//     console.log(`${5} * ${i} = ${5*i}`);
// }

//while loops
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// let i=5;
// while(i>=1){
//     console.log(i);
//     i--;
// }

// favourite movie game
// let favMovie = "avatar";
// let guess = prompt("Guess my fav movie name");
// while((guess != favMovie) && (guess!="quit")){
//     guess=prompt("wrong guess !!! try again");
// }
// if(guess==favMovie){
//     console.log("Correct !!!");
// }else{
//     console.log("You QUIT the game");
// }

// with arrays
// let fruits = ["apple","banana","cherry","grapes","carrot"];
// for(let i=0;i<fruits.length;i++){
//     console.log(i,fruits[i]);
// }

//nested arrays
// let heroes = [["ironman","spiderman","thor"],["superman","wonder women","flash"]];
// for(let i=0;i<heroes.length;i++){
//     console.log(`List #${i}`);
//     for(let j=0;j<heroes[i].length;j++){
//         console.log(heroes[i][j]);
//     }
// }

//for of loop
// let fruits = ["apple","banana","cherry","grapes","carrot"];
// for(fruit of fruits){
//    // console.log(fruit);
//    for(f of fruit){
//     console.log(f);
//    }
// }

// to print individual characters
// let name = "Nithin";
// for(char of name){
//     console.log(char);
// }

//nested for of loops
let heroes = [["ironman","spiderman","thor"],["superman","wonder women","flash"]];
for(hero of heroes){
    for(h of hero){
        console.log(h);
    }
}