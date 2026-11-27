//synchronous code excecution
// console.log("program started");
// console.log("program mid");
// for(let i=0;i<10234;i++)
// {
//     console.log("loading.........");
    
// }
// console.log("dealin with impdata");
// console.log("program ended");


//Asynchronous code execution

console.log("program started");
console.log("program mid");
function handlingdata(){
    // for(let i=0;i<102;i++)
    // {
    //     console.log("loading.........");
    
    // }
    console.log("done with pgm");
    
}
// clearTimeout(handlingdata)
// setTimeout(handlingdata,5000)
// setTimeout(handlingdata,3000)

// setInterval(handlingdata,2000)

let interval=setInterval(()=>{
    console.log("program.....");
    
},1000)
setTimeout(()=>{
    clearInterval(interval)
},5000)
console.log("dealing with impdata");
console.log("program ended");
