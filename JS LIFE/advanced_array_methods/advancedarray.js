// let array=[1,2,3,4,5]
// for(let i=0;i<array.length;i++)
// {
//     console.log(array[i]);
    
// }


// let array=[1,2,3,4,5]
// function multiply(x){
//     return x*5
// }
// let newarray=array.map(multiply)
// console.log("newarray "+newarray);
// console.log("original array "+array);

//shorter way
// let newarray=array.map(x => x*5)

// array.map((item,index,orgarray)=>{
//     console.log(item,index,orgarray);
    
// })

//cube af array using map
// arr=[1,2,3,4,5]
// let result=arr.map(num => num**3)
// console.log(result);


//square of array using map
// let arr=[10,20,30,40,50]
// let result=arr.map((item,index,org)=>item*item)
// console.log(result);


//Filter()

// let data=[1,2,3,4,5,6,7,8,9,10]
// let newdata=data.map((item)=>{
//     if(item%2==0) return item
// })
// console.log(newdata);


// let data=[1,2,3,4,5,6,7,8,9,10]
// let result=data.filter((item,index,org)=> item%2===0)
// let result1=data.filter((item,index,org)=> item%2)
// console.log(result);
// console.log(result1);

//pgm to get a string whose length is greater than 5
// let arr=["kavyanjali","ramu","swapna","rani","praveen"]
// let result=arr.filter(str=>str.length>5)
// console.log(result);

//pgm to get names that starts r
// let arr=["kavyanjali","ramu","swapna","rani","praveen"]
// let result=arr.filter(str=>str.startsWith('r'))
// console.log(result);

//pgm to get a array that does not contain empty string
// let arr=["kavyanjali"," ","swapna"," ","praveen"]
// let result=arr.filter(str=>str!=" ")
// console.log(result);

//pgm to get names contining a 
// let arr=["kavyanjali","divy","swapna","praveen"]
// let result=arr.filter(str=>str.includes('a'))
// console.log(result);

// pgm to get numbers containg 5 in it
// let arr=[55,36,45,78,105,89,95]
// let result=arr.filter(num=>num.toString().includes("5"))
// console.log(result);


//reduce() 
// let data=[1,2,3,4,5,6,7,8,9,10]
// let sum=0
// for(let i=0;i<data.length;i++)
// {
//     sum=sum+data[i]

// }
// console.log(sum);


// let result=data.reduce((acc,curv)=>acc*curv,0)  //0
// let result1=data.reduce((sum,currnum)=>sum+currnum)  //55

// console.log(result);
// console.log(result1);


// let newdata=data.reduce((acc,x)=>{
//     return acc+ x
// },100)
// console.log(newdata);  //155


// sum of all the even numbers in the array
// arr=[1,2,3,4,5]
// let result=arr.filter(num=>num%2===0).reduce((sum,num)=>sum+num)
// console.log(result);

// count of odd numbers in the array
// let arr = [1,2,5,8,9,4,6,7];
// let result = arr.filter(n => n % 2 !== 0).reduce((count) => count + 1, 0);
// console.log(result);

//find the sum of square of a given element
// let arr = [1, 2, 3, 4, 5];
// let result = arr.map(n => n * n).reduce((sum, n) => sum + n, 0);
// console.log(result);

//count how many numbers are divisible by 2 and 3
// let arr = [6, 10, 12, 15, 18, 20, 24];
// let result = arr.filter(n => n % 2 === 0 && n % 3 === 0).reduce(count => count + 1, 0);
// console.log(result);

//find total number of characters in all the string
let arr = ["hello", "world", "javascript"];
let result = arr.map(str => str.length).reduce((sum, n) => sum + n, 0);
console.log(result);
