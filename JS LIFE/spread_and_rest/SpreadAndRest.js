// spread and rest--------both works with (...)threeable dots
//spread-uncpacking the values
//rest-packing the values
//these are used with array,object,function

//copy the data
// let array=['rani','somu','ram','raju']
// let copiedarray=array
// console.log("before adding");

// console.log(copiedarray);
// console.log(array);
// copiedarray.push('kavya')

// console.log("after adding");
// console.log(copiedarray);
// console.log(array);

// copying by using spread operator

// let array=['rani','somu','ram','raju']
// let copiedarray=[...array]
// copiedarray.push('xyz')
// console.log(copiedarray);
// console.log(array);


//combining multiple arrays
// let arr1=["rani","raja"]
// let arr2=["john","jack"]
// let comarry=[...arr1,...arr2]
// console.log(comarry);


//updating the array
// let arr1=["rani","raja"]
// let updated_array=[...arr1,'ram']
// console.log(updated_array);

//min and max
// let array=[1,2,3,4,5]
// console.log(Math.min(...array));
// console.log(Math.max(...array));


//spread with object
// let info1={
//     name:"rani",
//     age:40,
// }
// let info2={
//     name:"raja",
//     age:67,
// }
// let newobj={...info1,...info2}
// console.log(newobj);

//spread with functions
// function add(a,b,c,d){
//     let result=a+b+c+d
//     console.log(result);
    
// }
// let marks=[20,50,80,90]
// add(...marks)

//spread with string
// let str="javascript"
// console.log(...str);
// console.log([...str]);

//------------------------------------------------------------------------------------------------------------------------------------------------

// REST

// function addittion(name,l_name,...marks){
//     console.log(name);
//     console.log(l_name);
//     console.log(marks);
    
// }
// let marks=[20,50,80,90,60]
// addittion("somu",'rajput',80,90,20)

//destructuring with array
// let array=[1,2,3,4,5885,3083,30]
// let [num1,num2,...others]=array
// console.log(...others);


//destructuring with object
 