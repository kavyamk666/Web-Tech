// spread and rest--------both works with (...)threeable dots
//spread-uncpacking the values
//rest-packing the values
//these are used with array,object,function

//copy the data
let array=['rani','somu','ram','raju']
let copiedarray=array
console.log("before adding");

console.log(copiedarray);
console.log(array);
copiedarray.push('kavya')

console.log("after adding");
console.log(copiedarray);
console.log(array);

// copying by using spread operator

// let array=['rani','somu','ram','raju']
// let copiedarray=[...array]
// copiedarray.push('xyz')
// console.log(copiedarray);
// console.log(array);

