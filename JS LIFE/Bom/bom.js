// BOM METHODS //

//1.window.alert()---> it is used to give alert messages or popups
// window.alert("logged in sucessfully")
// //or
// alert("hii ")

//2.window.confirm()--->to accepts boolean values from user and the output will be in boolean values
// let userinput=window.confirm("are you sure")
// console.log(userinput);

//3.window.prompt()--->takes user input

// let data=window.prompt("enter your name")
// console.log(data);


//4.window.open()-->
// function handleclick(){
//     if(true){
//     // window.open('https://www.google.com','_blank', "width:400px,height:500px")
//     // 
//     //5.window.close()
//     window.close()
//     }
// }


//location object

// console.log(location.href);
// console.log(location.pathname);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.port);

// // location.assign("https://www.google.com")


// function handlereload(){
//     location.reload()
// }

///History object

// function handleclick(){
//     console.log("hii");
//     // window.history.forward()
//     // history.go(2)
//     history.go(0)
    
// }

//storage object
//local storage
// let email='somu@gmail.com'
// let password='132453'
// // localStorage.setItem(email,password)


// let gettingDataFromBrowser=localStorage.getItem('somu@gmail.com')
// console.log(gettingDataFromBrowser);

//session storage
// localStorage.clear()  ----> to clearthe localstorage
let email='somu@gmail.com'
let password='132453'
// sessionStorage.setItem(email,password)


let gettingDataFromBrowser=sessionStorage.getItem('somu@gmail.com')
console.log(gettingDataFromBrowser);

