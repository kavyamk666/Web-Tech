//2. innerText------>get or set html cotent
// let section=document.getElementsByTagName('section')[0]
// section.innerText='<h1>Hello Javascript</h1>'

//applying image in javascript
// let section = document.getElementsByTagName('section')[0]
// section.innerHTML = '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKRyzzog1DNrV7hpE6A8AZFb7yoyO3YMixsY9D_DZ9p3AfY2RKp4H9u8CL&s=10" alt="">'

// section.innerHTML = '<img src="https://plus.unsplash.com/premium_photo-1694819488591-a43907d1c5cc?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" width="300" height="200">'

//3.inserting styling
// let section=document.getElementsByTagName('section')[0]

// //section.style.color="red"
// section.style.backgroundColor='yellow'
// section.style.fontSize='90px'

//modifying attributes

//1.getAttribute

// let image=document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('src'));
// console.log(image.getAttribute('alt'));

//2.setattribute

// console.log(image.setAttribute('src',"hdjdjdj"));------- this is not posssible for that we use set attribute
// console.log(image.setAttribute('src','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCa_Yo3MBb3vWXLNvKGWEztquB7IA9am1l-fvIRNAA4B-6IsxupPNRwN4&s=10'));

//3.removeattribute
// let image=document.getElementsByTagName('img')[0]
// image.removeAttribute('src')

// 4.hasAttribute
// console.log(image.hasAttribute('src'));


//CREATING HTML ELEMENT FROM JS
// let head=document.createElement('h1')
// head.innerHTML="hello javascript"
// document.body.append(head)

//creating a video tag in js

// let video=document.createElement('video');
// video.setAttribute('src','https://pixabay.com/videos/download/video-371424_medium.mp4')
// video.setAttribute('controls',' ')
// video.setAttribute('width',' 500')

// document.body.appendChild(video)


// let video = document.createElement('video');

// video.setAttribute('src', 'https://www.w3schools.com/html/mov_bbb.mp4');
// video.setAttribute('controls', '');
// video.setAttribute('width', '500');

// document.body.appendChild(video);


// let video1 = document.createElement('video');
// video1.setAttribute('src', 'https://www.w3schools.com/html/mov_bbb.mp4');
// video1.setAttribute('controls', '');
// video1.setAttribute('width', '500');

// let video2 = document.createElement('video');
// video2.setAttribute('src', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4');
// video2.setAttribute('controls', '');
// video2.setAttribute('width', '500');

// document.body.appendChild(video1);
// document.body.appendChild(video2);





