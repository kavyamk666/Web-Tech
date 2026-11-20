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
// console.log(Array.of(1,2,3,45));
// console.log(Array.of(10));


// 2.-------------INSTANCE METHODS--------------------------

//1.push() inserting an element at end of the array
// let array=[1,2,3,4,5]
// array.push("kavya")
// console.log(array);

//2.pop()-removes the last element from the array
// let array=[1,2,3,4,5]
// array.pop("kavya")
// console.log(array);


//3.shift()-remove the first element from the array
// let array=[1,2,3,4,5]
// array.shift()
// console.log(array);

//4.Unshift- it shifts the specified element to first value of an array
// let array=[1,2,3,4,5]
// array.unshift("kavya")
// console.log(array);

//5.slice()-returns a shallow copy of a portion of an array into new array
// let array=[10,20,30,40,50,60,70]
// console.log(array.slice(2));
// console.log(array.slice(3,5));
// console.log(array.slice(-2));
// console.log(array.slice(4,2));
// console.log(array.slice(-2,-4));
// console.log(array.slice(-5,-2));


//6.splice()-it does not return original aray and when it returns it gives the deleted values array
// let array=[10,20,30,40,50]
// // let deleteddata=array.splice(1,2)
// let deleteddata=array.splice(1,0,"rani","somu","raju")
// console.log("deletedarray",deleteddata);
// console.log(array);


//7.concat()-merges two or more array
// let array1=[10]
// let array2=[20]
// console.log(array1.concat(array2));

//8.reverse()-
// let array=[10,20,30,40]
// console.log(array.reverse());


//9.join()-converts array to string using separator
// let arr=[10,20,30,40]
// console.log(arr.join(""));
// console.log(arr.join("_"));

//10.indexof()-rteurns index of first index of an ele and returns -1 if not found
// let arr=[1,2,3,4,5,3]
// console.log(arr.indexOf(3));
// console.log(arr.indexOf(30));

//11.lastindexof()-returns the index of last ele and returns -1 if not present
// let arr=[1,2,3,4,5,3]
// console.log(arr.lastIndexOf(3));
// console.log(arr.lastIndexOf(30));


//12.includes()-it check whether a value is present or not if present it returns true else false
// let arr=[10,20,30,40,50]
// console.log(arr.includes(10));
// console.log(arr.includes(80));


//13.entries-it returns the complete iterable format of array
// let arr=[10,20,30,40,50]
// for(let x of arr.entries())
// {
//     console.log(x);
    
// }

//keys
// for(let x of arr.keys())
// {
//     console.log(x);
    
// }

//14.values
// let arr=[10,20,30,40,50]
// for(let x of arr.values())
// {
//     console.log(x);
    
// }


//15. every()-
// let arr1=[2,4,6,7]
// let data=["red","white","green"]
// console.log(arr1.every((num)=>num%2===0));
// console.log(arr1.every((data)=>data !==undefined));




