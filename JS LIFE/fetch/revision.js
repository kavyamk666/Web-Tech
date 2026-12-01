//using modern method
// let data =fetch('https://Fakestoreapi.com/products')
// async function handlingdata(){
//     try{
//         let result=await data
//         let result1= await result.json()
//         console.log(result1);
        
//     }
//     catch(err){
//         console.log(err);
        
//     }
// }
// handlingdata()


//using tradtional method
let data=fetch('https://Fakestoreapi.com/products')
.then((result)=>{
    return result.json()
}).then((finaldata)=>{
    console.log(finaldata);
    
}).catch((err)=>{
    console.log(err);
    
})