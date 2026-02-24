// let url = "https://catfact.ninja/fact";


// fetch(url)
//     .then((res) => {
//     console.log(res);
//     return res.json();
// }).
// then((data) => {
//     console.log(data.fact);
// })
// .catch((err) => {
//     console.log("err - ", err);
// });


// async function getFacts(){
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data);
//     // console.log(res);
// }

// getFacts();

let btn = document.querySelector("button");
btn.addEventListener("click",async () => {
    let fact = await getFacts();
    let p = document.querySelector("p");
    p.innerText = fact;
})

let url = "https://catfact.ninja/fact";

async function getFacts(){
    try{
        let res = await axios.get(url);
        return res.data.fact;
    }
    catch (e){
        console.log(e);
        return "no fact found";
    }
}

