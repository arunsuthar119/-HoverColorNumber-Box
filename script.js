let ge1=document.getElementById("game1");
ge1.addEventListener("mouseenter",function(){
  let r=Math.floor(Math.random()*100);
  ge1.innerHTML="<h1>"+r+"</h1>";
})
ge1.addEventListener("mouseleave",function(){
  ge1.innerHTML="<h1>1</h1>"

})
ge1.addEventListener("dblclick",function(){
  let r1=Math.floor(Math.random()*256);
  let r2=Math.floor(Math.random()*256);
  let r3=Math.floor(Math.random()*256);

  ge1.style.backgroundColor=`rgb(${r1},${r2},${r3})`;
})

let ge2=document.getElementById("game2");
let clr="green"
ge2.addEventListener("mouseenter",function(){
if(clr=="green"){
  ge2.style.backgroundColor="green"
  clr="red"
}
else if(clr=="red"){
  ge2.style.backgroundColor="red"
  clr="blue"
}
else{
  ge2.style.backgroundColor="blue"
  clr="green"
}

})
ge2.addEventListener("mouseleave",function(){
  ge2.style.backgroundColor="white"
  })


  let ge3=document.getElementById("game3");
ge3.addEventListener("mouseenter",function(){
  let r1=Math.floor(Math.random()*256);
  let r2=Math.floor(Math.random()*256);
  let r3=Math.floor(Math.random()*256);

  ge3.style.backgroundColor=`rgb(${r1},${r2},${r3})`;

})
ge3.addEventListener("mouseleave",function(){
ge3.style.backgroundColor="white"

})


let ge4=document.getElementById("game4");
ge4.addEventListener("mouseenter",function(){
  let r1=Math.floor(Math.random()*256);
  let r2=Math.floor(Math.random()*256);
  let r3=Math.floor(Math.random()*256);
ge1.style.backgroundColor=`rgb(${r1},255,255)`
 ge2.style.backgroundColor=`rgb(255,${r2},255)`
 ge3.style.backgroundColor=`rgb(255,255,${r3})`
  
})
 
ge4.addEventListener("mouseleave",function(){
  ge1.style.backgroundColor="white"
 ge2.style.backgroundColor="white"
 ge3.style.backgroundColor="white"
})