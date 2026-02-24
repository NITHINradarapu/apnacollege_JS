// let students = ["tony","stark","captain","america"];
// console.log(students);

//methods
let cars = ["audi","BMW","camry","dodge"];
// cars.push("toyota");
// console.log(cars);
// cars.unshift("omni");
// console.log(cars);
// // cars.pop();
// console.log(cars.pop());
// console.log(cars.shift());

//indexOf
// console.log(cars.indexOf("BMW"));
// //includes
// console.log(cars.includes("BMW"));
// //concat
// let cars1 = ["alto","tata","punch"];
// console.log(cars.concat(cars1));
// //reverse
// console.log(cars.reverse());

//splice
// let colors = ["pink","yellow","red","black","white"];
// console.log(colors)
// console.log(colors.splice(0,1));
// console.log(colors);
// console.log(colors.splice(0,2,"blue","purple"));
// console.log(colors);

//practice question
// let months = ['january','july','march','august'];
// console.log(months.splice(0,2,'july','june'));
// console.log(months); 

//practice question
// let lang = ['c','c++','html','javascript','python','java','c#','sql'];
// lang.reverse();
// console.log(lang.indexOf("javascript"));

//constant arrays
// const arr=[1,2,3,4];
// console.log(arr);
// arr.push(5);

//nested arrays
// let arr = [[1,2],[3,4],[5,6]];
// console.log(arr);

//practice question
// let tic = [['X',null,'O'],[null,'X',null],['O',null,'X']];
// console.log(tic);

//practice question
// let arr = [7,9,0,-2];
// let n = 3;
// // 
// // console.log(arr.splice(0,n));
// console.log(arr.splice(-n));

//practice question
// let str = '';
// if(str.length==0){
//     console.log("String is empty");
// }else{
//     console.log("String is not empty");
// }

//practice question
// let str = "Nithin";
// let index = 2;
// if(str[index]==str[index].toLowerCase()){
//     console.log("true");
// }else{
//     console.log("flase");
// }

//practice question
let arr = [1,"Nithin",9.5];
let index = 9.5;
if(arr.indexOf(index)!=-1){
    console.log("exists");
}else{
    console.log("doesn't exists");
}