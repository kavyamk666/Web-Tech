// console.log("hello events");

//handling events

//1.Inline event handling
// function handlingClick(){
//     console.log("I am your Boss");
    
// }


//2.assigning event property
// let btn=document.getElementById('btn')
// btn.onclick=function print(){
//     console.log("hello js");
    
// }


//3.AssEventListern()
let btn=document.getElementById('btn')
// btn.addEventListener(eventName,ActionToBeTaken(function))
btn.addEventListener("mouseenter",function(){
    console.log("mouse entered");
    
})