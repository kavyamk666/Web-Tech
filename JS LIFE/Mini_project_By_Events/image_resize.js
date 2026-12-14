// let btn=document.getElementsByTagName('button')[0]

// function handlingClick(e){
//     console.log("hello");
//     console.log(e.target);
    
    
// }

//event object---->pointer object
// btn.addEventListener('click',function(e){
//     console.log(e.target.innerText);
    
// })

// btn.addEventListener('click',handlingClick)

let inputfeild=document.getElementsByTagName('input')[0]
inputfeild.addEventListener('change',handlingInput)
let inputValue=''
function handlingInput(e){
    inputValue=e.target.value
}

let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingClick)
function handlingClick(e){
    e.preventDefault()

    //create new image element
    let img=document.createElement("img")
    img.setAttribute('src',inputValue)
    img.setAttribute("alt",'Catimage')

    //styling image
    img.style.width='200px'
    img.style.height='200px'
    img.style.borderRadius='50%'
    img.style.justifyContent='center'
    document.body.append(img)

    // console.log(inputValue);
    
}


