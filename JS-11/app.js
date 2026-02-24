let btns = document.querySelectorAll("button");
for(btn of btns){
    // btn.onclick = sayHello;
    // btn.onmouseenter = function(){
    //     console.log("your pointer is on button");
    // }
    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayHiii);
}
// btn.onclick = function(){
//     console.log("Button was clicked");
// };

function sayHello(){
    alert("Hello");
};


function sayHiii(){
    alert("Hiii");
};

