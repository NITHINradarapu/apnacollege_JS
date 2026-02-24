// function saveToDb(data){
//     return new Promise((resolve,reject) => {
//         let interntSpeed = Math.floor(Math.random() * 10 )+1;
//         if (interntSpeed > 4) {
//             resolve("sucessss");
//         }else{
//             reject("reject");
//         }
//     })
// }
// saveToDb("nithin").then(() => {
//     console.log("promise was resolveed");
// }).catch(() => {
//     console.log("promise was rejected");
// })

// let h1 = document.querySelector("h1");

// function changeColor(color,delay,nextColor){
//     setTimeout(() => {
//         h1.style.color = color;
//         if(nextColor){
//             nextColor();
//         }
//     }, delay)
// }

// changeColor("red",1000,() => {
//     changeColor("blue",1000, () => {
//         changeColor("yellow",1000, () => {
//             changeColor("grey",1000)
//         });
//     });
// });

// function changeColor(color, delay){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = color;
//             resolve("changed")
//         }, delay)
//     })   
// }

// changeColor("red",1000).then(()=> {
//     console.log(" red color");
//     return changeColor("orange",1000);
// }).then(() => {
//     console.log("orange color");
//     return changeColor("green",1000)
// }).then(() => {
//     console.log("green color");
//     return changeColor("yellow",1000)
// })



// function getNum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve(num);
//         },1000);
//     });
// }

// async function demo() {
//     await getNum();
//     await getNum();
// }



let h1 = document.querySelector("h1");

function changeColor(color,delay){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            if(num > 3) {
                reject("promise rejected");
            }
            h1.style.color = color;
            console.log(`color changed to ${color}`);
            resolve("color changed");
        }, delay);
    });
}


async function demo() {
    try{
        await changeColor("red",1000);
        await changeColor("blue",1000);
        await changeColor("orange",1000);
        await changeColor("pink",1000);
    }catch(err){
        console.log("error caught");
        console.log(err);
    }
  
}

demo();