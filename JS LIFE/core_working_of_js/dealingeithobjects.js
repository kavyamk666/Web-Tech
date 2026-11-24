// let userinfo={
//     name:"ramu",
//     age:100,
//     flag:false,

//     working:function(){
//         console.log("ramu is working");
        
//     }
// }
// console.log(userinfo);


// function add(a,b){
//     console.log(a+b);
    
// }
// // add(10,20)
// console.log(add.length);
// console.log(add.name);

// pass data as value
// let data1=10
// let data2=data1
// console.log(data1);
// console.log(data2);
// console.log("after updation");
// data2=100
// console.log("data 1 " + data1);
// console.log("data 2 " + data2);

//passing data as reference
// let obj1={
//     name:"somu",
//     age:23
// }
// obj2=obj1
// console.log(obj1);
// console.log(obj2);
// console.log("after updation");
// obj2.age=90
// console.log(obj1);
// console.log(obj2);

function outerfunction(){
    console.log("outerfunction execution started");
    
    let impdata=10
    function innerfunction()
    {
        console.log("innerfunction exec started");
        
        console.log("accessing outerfunction value "+impdata);
        console.log("innerfunction exe ended");
        
    }
    console.log("outerfunction exec ended");
    
    return innerfunction
}
let result=outerfunction()
result()




