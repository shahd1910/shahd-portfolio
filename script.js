// script.js

// TYPING EFFECT

const words = [
  "Flutter",
  "Firebase",
  "Clean Architecture",
  "Modern UI"
];

let wordIndex = 0;
let charIndex = 0;

const typing =
  document.querySelector(".typing");

function typeEffect(){

  if(charIndex < words[wordIndex].length){

    typing.textContent +=
      words[wordIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect,100);

  }else{

    setTimeout(eraseEffect,1500);

  }

}

function eraseEffect(){

  if(typing.textContent.length > 0){

    typing.textContent =
      typing.textContent.slice(0,-1);

    setTimeout(eraseEffect,50);

  }else{

    wordIndex++;

    if(wordIndex >= words.length){

      wordIndex = 0;

    }

    charIndex = 0;

    setTimeout(typeEffect,500);

  }

}

typeEffect();


// CURSOR

const cursor =
  document.querySelector(".cursor");

document.addEventListener(
  "mousemove",
  (e)=>{

    cursor.style.left =
      e.clientX + "px";

    cursor.style.top =
      e.clientY + "px";

});


// PARTICLES

const particles =
  document.querySelector(".particles");

for(let i=0;i<40;i++){

  const span =
    document.createElement("span");

  span.style.width =
    Math.random()*6+2+"px";

  span.style.height =
    span.style.width;

  span.style.left =
    Math.random()*100+"%";

  span.style.top =
    Math.random()*100+"%";

  span.style.animationDuration =
    Math.random()*10+5+"s";

  particles.appendChild(span);

}