// let data=[1,2,3,4,5]
// console.log(data);


// let data=["kavya",23,true,function(){console.log("hello i am inside array as a item of array")}]
// data[1]=90
// console.log(data);
// console.log(typeof data);
// console.log(data.length);
// console.log(data[3]());


// let a=[1,2,3,4]
// console.log("before modification",a);
// a[1]=100
// console.log("after modification",a);

// let array=new Array(10,20,30,40,50)
// console.log(array);

//using literal    it considers 10 as value and 1 as length
// let array=[10]
// console.log(array);
// console.log(array.length);


//using constructor  it considers 10 empty spaces for values and 10 as length
// let array=new Array(10)
// console.log(array);
// console.log(array.length);



//------------------------METHODS OF ARRAY--------------------------------//
// 1. ---------STATIC METHOD---------//
//1.Array.from

// let data="javascript"
// console.log(Array.from(data));

// not iterable for boolean and numbers
// let data=89
// console.log(Array.from(data));

// let data=true
// console.log(Array.from(data));

// syntax is Array.from(ArrayRef,function)

// let data=[1,2,3,4,5]
// console.log(Array.from(data,(num)=>num*5));


// let data="javascript"
// console.log(Array.from(data,(string)=>string+0));
// console.log(Array.from(data,(string)=>string+0).toString());
// console.log(Array.from(data,(string)=>string+0).toString().replaceAll(",",""));


//2. Array.isArray()

// let data=[1,3,2,4,5]
// // console.log(Array.isArray(data));
// if(Array.isArray(data))
// {
//     console.log("data recived in the form of array");
    
// }
// else{
//     console.log("data does not recived in the form of array");
    
// }

// 3. Array.of()
console.log(Array.of(1,2,3,45));
console.log(Array.of(10));





