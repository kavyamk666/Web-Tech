//cafe
function orderfood(callback){
    setTimeout(()=>{
        console.log("food is ordered");
        callback()
        
    },2000);
}
function preparefood(callback){
    setTimeout(()=>{
        console.log("food is prepared");
        callback()
        
    },2000);
}
function payment(callback){
    setTimeout(()=>{
        console.log("payment is done");
        callback()
        
    },2000);
    
}
function takeaway(callback){
    setTimeout(()=>{
        console.log("food is ready to takeaway");
        callback()
        
    },2000);
}
orderfood(()=>{
    preparefood(()=>{
        payment(()=>{
            takeaway(()=>{
            console.log("enjoy your food 😍");
            
            })

        })
        
        
    })
})