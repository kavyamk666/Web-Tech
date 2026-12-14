// let  data=fetch('https://api.github.com/users')
// .then((result)=>{
//     return result.json()
// }).then((finalData)=>{
//     console.log(finalData);
    
// })
// .catch((err)=>{
//     console.log(err);
    
// })

// let data =fetch('https://api.github.com/users')
// async function handlingfetch(){
//     try{
//         let result=await data
//         let result1=await result.json()
//         console.log(result1);
        

//     }
//     catch(err){
//         console.log(err);
        
//     }
// }
// handlingfetch()



// let data=fetch('https://api.github.com/users')
// async function handledata(){
//     let result=await data;
//     let finaldata=await result.json();
//     console.log(finaldata);
    
// }
// handledata()

// let data=fetch('https://api.github.com/users')
// console.log(data);       //Promise { <pending> }

//get method
let data=fetch('',{
    method:'get'
})