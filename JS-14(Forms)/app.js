let form = document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();
    
    let inp = document.querySelector("input");
    console.dir(inp);
    console.log("Value of input text is =",inp.value);
})