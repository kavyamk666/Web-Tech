// function print()
// {
//     console.log("hello,Javascript");
//     console.log("how are you");
       
// }
// print()


//NAMED FUNCTION
// function greet()
// {
//     console.log("Good morning");
    
    
// }
// greet()

// function greet1()
// {
//     console.log("Good afternoon");   
    
// }
// greet1()


// function greet(name)
// {
//     console.log("welcome " + name);
    
// }
// greet("amogh")

// function greet(time)
// {
//     if (time<12)
//     {
//         console.log("good morning");
        
//     }
//     else if(time<17)
//     {
//         console.log("good afternoon");
//     }
//     else if(time<20)
//     {
//         console.log("good evening");
//     }
//     else
//     {
//       console.log("invalid Timings");  
//     }
// }
// greet(9)
// greet(14)
// greet(19)
// greet(26)


//FUNCTION WITH RETURN

// function TotalMarks(m,p,c,k,e)
// {
//     return m+p+c+k+e
// }
// let result=TotalMarks(90,35,67,89,90)
// console.log(result + 5);


//ANONYMOUS FUNCTION
// let bhoot=function()
// {
//     console.log("hello, I am Bhoot");
    
// }
// bhoot()


//ARROW FUNCTION
//1
// let addition=(a,b)=>a+b
// console.log(addition(10,20));


//2
// let addition=a=>a+20
// console.log(addition(10));

//3
// let addition=_=>20+20
// console.log(addition());

//IMPLICIT AND EXPLICIT RETURN
// let addition=(a,b)=>a+b
// console.log(addition(10,20));


// let addition=function printadd()
// {
//     console.log(10+20);                //FUNCTION EXPRESSION
    
// }
// addition()
// // printadd() rises error


//CALLBACK FUNCTION-  A function which is called as a argument to another function is known as callback function

// function add()
// {
//     console.log(10+20);
    
// }
// function task(fun)
// {
//     fun()
// }
// task(add)

//ANOTHER WAY-USE CASES
// function task(somu)
// {
//     somu()
// }
// task(
//     function()
// {
//     console.log(20+20);
    
// }
// )


//HOF- A function which is passed as a callback parameter to another function
// function Task()
// {
//     return function(){
//         console.log("thnak you");
        
//     }
// }
// let result=Task()
// result()


//CALCI PGM

// function add(a,b){
//     return a+b
// }
// function sub(a,b){
//     return a-b
// }
// function mul(a,b){
//     // return a*b
//     console.log(a*b)
// }
// function div(a,b){
//     return a/b
// }
// function calci(callback,a,b)
// {
//     // console.log(callback,a,b)
//     callback(a,b)
// }
// calci(mul,10,2)



//EXAMPLE FOR HOF AND CALLBACK

// function greeting(callback)
// {
//     console.log("welcome to xyz cafe");
//     console.log("you can place a order here");
//     callback()
//     // chicken_biriyani()  another way but not recomended without callback
//     // veg_biriyani()
    
    
// }
// function chicken_biriyani()
// {
//     console.log("thank you for your order");
//     console.log("your order chicken_biriyani is getting ready");
//     console.log("thank you for your order");
    
    
    
// }
// function veg_biriyani()
// {
//     console.log("thank you for your order");
//     console.log("your order veg_biriyani is getting ready");
//     console.log("thank you for your order");
    
    
    
// }
// greeting(veg_biriyani)


//USING SETTIMEOUT
// function greeting(callback,takeaway)
// {
//     console.log("welcome to xyz cafe");
//     console.log("you can place a order here");
//     callback(takeaway)
    
    
    
// }
// function chicken_biriyani(takeaway)
// {
//     setTimeout(()=>{
//         console.log("thank you for your order");
//     console.log("your order chicken_biriyani is getting ready");
//     console.log("thank you for your order");
//     takeaway()
    
//     },5000)
    
    
// }
// function veg_biriyani()
// {
//     setTimeout(()=>{
//         console.log("thank you for your order");
//     console.log("your order veg_biriyani is getting ready");
//     console.log("thank you for your order");
//     },5000)
    
    
    
// }
// function takeaway()
// {
//     console.log("you can takeaway your order");
    
// }
// greeting(chicken_biriyani,takeaway)


