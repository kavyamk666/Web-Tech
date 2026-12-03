//creating a promise

// let myPromise = new Promise((resolve,reject)=>{
//     console.log("I am inside excutor function");
//     // resolve("data is recived")
//     reject("data is not recived")

// })
// console.log(myPromise);


//handling promise
//we have to ways to handle promise
//1.trditional way (.then() and .catch())

// let myPromise = new Promise((resolve,reject)=>{
//     console.log("I am inside excutor function");
//     // resolve("data is recived")
//     reject("data is not recived")

// })
// myPromise.then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);

// })


//2.modern way(async and await)
// To handle success and faliure state we use try and catch()
// let myPromise = new Promise((resolve,reject)=>{
//     console.log("I am inside excutor function");
//     // resolve("data is recived")
//     reject("data is not recived")

// })
// async function handlingMyownPromise() {
//     try{
//         let result=await myPromise 
//     console.log(result);
//     }catch(err){
//         console.log(err);

//     }
// }
// handlingMyownPromise()

// example
// let thumb=true;
// let p=new Promise((resolve,reject)=>{
//     if(thumb==true)
//     {
//         resolve("employee login successful")
//     }
//     else{
//         reject("employee login is unsuccessful")
//     }
// });
// async function display(){
//     try{
//         let result=await p;
//         console.log(result);

//     }
//     catch(err){
//         console.log(err);

//     }
// }
// display();


function orderfood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("food is ordered");
            resolve()

        }, 2000);

    })

}
function preparefood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("food is prepared");
            resolve()

        }, 2000);

    })

}
function takeaway() {
    return new Promise((reslove) => {
        setTimeout(() => {
            console.log("food is ready to takeaway");
            reslove()

        }, 2000);

    })

}
// callback hell
// orderfood(()=>{
//     preparefood(()=>{
//             takeaway(()=>{
//             console.log("enjoy your food 😍");

//             })


//     })
// })

// traditional way to handle callback hell problem by promise
// orderfood().then((result) => {
//     console.log(result);
//     return preparefood()
// }).then((result) => {
//     console.log(result);
//     return takeaway()

// }).then((result) => {
//     console.log(result);
//     console.log("enjoy your meal");


// }
/////////////////////
// orderfood().then(()=>{
//     return preparefood()
// }).then(()=>{
//     return takeaway()
// }).then(()=>{
//     console.log("enjoy your food😎");
    
// })

//modern way
async function handlingdata(){
    await orderfood()
    await preparefood()
    await takeaway()
    console.log("enjoy your food😍");
    

}
handlingdata()