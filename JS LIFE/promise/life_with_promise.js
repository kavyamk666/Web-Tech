//creating a promise

// let myPromise = new Promise((resolve,reject)=>{
//     console.log("I am inside excutor function");
//     resolve("data is recived")
//     // reject("data is not recived")
    
// })
// console.log(myPromise);


//handling promise
//we have to ways to handle promise
//1.trditional way (.then() and .catch())

let myPromise = new Promise((resolve,reject)=>{
    console.log("I am inside excutor function");
    // resolve("data is recived")
    reject("data is not recived")
    
})
myPromise.then((data)=>{
    console.log(data);
}).catch((err)=>{
    console.log(err);
    
})
