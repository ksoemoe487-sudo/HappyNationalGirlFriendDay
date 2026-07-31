// Password Check


function checkPassword(){


let password =
document.getElementById("password").value;



// Change this date ❤️

let correctPassword="29102025";



if(password === correctPassword){


document.getElementById("welcome")
.style.display="none";


document.getElementById("main")
.style.display="block";



document.getElementById("music")
.play();



startTyping();


}

else{


document.getElementById("error")
.innerHTML=
"Wrong Date 😢 Try Again ❤️";


}



}




// Typing Effect


let text=`

Dear Htet Enzale ❤️


Thank you for coming into my life.


Your smile makes my world brighter.


I promise I will always care about you
and create beautiful memories together.


You are my special person forever ❤️



`;



let i=0;


function startTyping(){


let box=document.getElementById("typing");


function typing(){


if(i < text.length){


box.innerHTML += text.charAt(i);

i++;


setTimeout(typing,50);


}


}


typing();


}







// Falling Roses


function rose(){


let r=document.createElement("div");


r.className="petal";


r.innerHTML="🌹";


r.style.left=
Math.random()*100+"vw";


r.style.animationDuration=
(3+Math.random()*5)+"s";


document
.getElementById("petals")
.appendChild(r);



setTimeout(()=>{

r.remove();

},8000);



}



setInterval(rose,300);







// Counter


let start=new Date("2024-10-29");



function counter(){


let now=new Date();


let diff=now-start;


let days=
Math.floor(
diff/(1000*60*60*24)
);



document.getElementById("time")
.innerHTML=
days+" Days ❤️";


}



setInterval(counter,1000);

counter();







// Final


function showFinal(){


document.getElementById("final")
.style.display="block";


}