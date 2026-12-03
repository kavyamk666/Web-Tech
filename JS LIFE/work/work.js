//1.generate a otp
// let otp=Math.floor(Math.random()*900000)+100000
// console.log(otp);

//2.create a dice
// let dice=Math.floor(Math.random()*6)+1
// console.log(dice);

//3.compare two dates and get which one is earlier
// let date1=new Date("2026-12-03");
// let date2=new Date("2026-11-25");
// if (date1.getTime() < date2.getTime())
// {
//     console.log("date1 is earlier");
    
// }
// else if(date1.getTime() > date2.getTime())
// {
//     console.log("date2 is earlier");
    
// }
// else{
//     console.log("both are equal");
    
// } 
//4.calculate the difference between two dates in days
// let date1=new Date("2026-12-03");
// let date2=new Date("2026-11-25");
// let diff=Math.abs(date1.getTime()-date2.getTime())
// let days=Math.floor(diff/(1000*60*60*24))
// console.log(days);


//5.extract the random array elements
let array=[10,20,30,40,50]
let index=Math.floor(Math.random()*array.length)
console.log(array[index]);

