// let btn = document.querySelector('button');
// btn.addEventListener("click",function() {
//     console.log("Button clicked");
// })

// let inp = document.querySelector('input');
// inp.addEventListener("keydown",function(){
//     console.log("key was pressed");
// })
// inp.addEventListener("keyup",function(){
//     console.log("key is released");
// })

let inp = document.querySelector('input');
inp.addEventListener("keydown",function(event){
    console.log("code = ",event.code);
    if(event.code=="ArrowUp"){
        console.log("moves forward");
    }else if(event.code=="ArrowDown"){
        console.log("moves backward");
    }else if(event.code=="ArrowLeft"){
        console.log("moves left");
    }else if(event.code=="ArrowRight"){
        console.log("moves Right");
    }
})