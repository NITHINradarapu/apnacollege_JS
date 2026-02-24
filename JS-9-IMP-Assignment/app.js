// add the following elements to the container using only JS and the DOM methods
// <p> -> red "hey i'm red"
// <h3> bule -> "i'm a blue <h3>"
// <div> black border and pink bngcolor 
    // h1 -> im in a div
    // p -> me too

let para1 = document.createElement('p');
para1.innerText="Hey I'm red!";
document.querySelector('body').append(para1);
// para1.style.color="red";
// or using css style by calling classList method and appending to it
para1.classList.add('red');

let h3 = document.createElement('h3');
h3.innerText="I'm a blue h3!";
document.querySelector('body').append(h3);
// h3.style.color="blue";
h3.classList.add('blue');

let div = document.createElement('div');
let h1 = document.createElement('h1');
let para2 = document.createElement('p');


h1.innerText="I'm in a div!!!";
para2.innerText="Mee TOOO";

div.append(h1);
div.append(para2);
div.classList.add('box');

document.querySelector('body').append(div);