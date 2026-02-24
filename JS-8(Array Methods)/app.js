// Array methods
// let arr = [1,2,3,4,5,6];
// // function print(el){
// //     console.log(el);
// // }

// // arr.forEach(print);

// // OR

// arr.forEach(function (el){
//     console.log(el);
// })


/**-------------------------------------------------------------------------------------------------------------- */
// map method
// let num = [1,2,3,4];
// let double = num.map((el)=>{
//     return el*2;
// });
// console.log(double);


/**-------------------------------------------------------------------------------------------------------------- */
// filter function
//let nums = [1,2,3,4,5,6,7,8,9,0];
// let double = nums.filter((num) => (num %2 == 0));
// console.log(double);

// or

// let even = nums.filter((el) => {
//     return el%2 == 0;
// })
// console.log(even);

/**-------------------------------------------------------------------------------------------------------------- */
// every function
// all the elements in the array should pass the function
// let arr = [1,2,3,4];
// let arr = [0,2,4];
// let ev = arr.every((e) => (e%2== 0));
// console.log(ev);


/**-------------------------------------------------------------------------------------------------------------- */
// reduce method
// it redices the array into single value
// let arr = [1,2,3,4];
// let sum = arr.reduce((res,el)=> (res+el));
// console.log(sum);


/**-------------------------------------------------------------------------------------------------------------- */
// finding maximum in an array
// let nums = [1,9,5,7,34,6,82,99,5,7];
// let result = nums.reduce((max , ele) => {
//     if(ele > max){
//         return ele;
//     }else{
//         return max;
//     }
// });
// console.log(result);


/**-------------------------------------------------------------------------------------------------------------- */
// practice questions
// check if the elements in the array are multiples of 10 or not;
// let arr = [10,20,30,401,50];
// let res = arr.every((e) => (e%10==0));
// console.log(res);

// create a function to find the minimum number in the array


// function getMin(arr){
//     let res = arr.reduce((min , ele) => {
//         if(ele<min){
//             return ele;
//         }else{
//             return min;
//         }
//     });
//     return res;
// }

// let arr = [7,4,6,3,21,,6,90,1];

// console.log(getMin(arr));


/**------------------------------------------------------------------------------- */
// spread used to iterate over a function
// let num = [1,7,4,2,5,7,0];
// console.log(...num);
// console.log(Math.min(num[0],num[1],num[2])); // to write all the values is a difficult task to overcome this we use spread 
// console.log(Math.min(...num));

// //let char = ["HIII"];
// let char = [..."HIII"];


/**------------------------------------------------------------------------------------- */
// Assignment questions
//1
// let arr = [1,2,3,4];
// let square = arr.map((num) => num*num);
// console.log(square);
// let sum = square.reduce((res,ele) => ele+res);
// console.log(sum);
// let avg = sum/arr.length;
// console.log(avg);

//2
// let arr = [1,2,3,4,5,6];
// console.log(arr.map((arr) => arr+5));

//3
// let names = ["nithin","bunny","radarapu"];
// console.log(names.map((n)=>n.toUpperCase()));

//4
// const doubleAndReturnArgs = (arr, ...args) =>[
//     ...arr,
//     ...args.map((v)=> v*2),
// ];

// doubleAndReturnArgs([1,2,3,4]);
// doubleAndReturnArgs([2],10,4);


//5
const mergeObjects = (obj1,obj2)=> ({...obj1,...obj2});
mergeObjects({a:1,b:2},{c:3,d:4});