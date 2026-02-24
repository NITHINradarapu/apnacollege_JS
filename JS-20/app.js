let btn = document.querySelector("button");

let url = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
    let link = await getFact();

    let img = document.querySelector("img");
    img.setAttribute("src" , link);
});

async function getFact() {
    try{
        let res = await axios.get(url);
        return res.data.message;
    }catch(e){
        console.log(e,"error occured");
    }
}