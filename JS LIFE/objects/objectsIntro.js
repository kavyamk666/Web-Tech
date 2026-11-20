// let userinformation={
//     name:"kavya",
//     IsLoggedIn:true,
//     age:23,

//     reading:function(){
//         console.log("kavya is reading");

//     },
//     sleeping:function(){
//         console.log("kavya is sleeping");


//     }
// }
// console.log(userinformation);


//EXAMPLES//
//1
// let student = {
//     name: "Kavya",
//     age: 23,
//     marks: 85,
//     isPassed: true,
//     course: "MCA"
// };
// console.log(student);


// //2 mobile
// let mobile = {
//     brand: "Samsung",
//     price: 25000,
//     color: "Black",
//     isAvailable: true,
//     features: ["Camera", "Bluetooth", "WiFi"]
// };
// console.log(mobile);

// //3 employee details
// let employee = {
//     name: "Rahul",
//     id: 101,
//     salary: 30000,
//     department: "IT",
//     isWorking: true
// };
// console.log(employee);


// //4 car
// let car = {
//     brand: "BMW",
//     model: "X5",
//     price: 5000000,
//     colors: ["Black", "White", "Blue"],
//     start: function() {
//         console.log("Car is starting");
//     }
// };
// console.log(car);
// car.start();


// //5 book
// let book = {
//     title: "JavaScript",
//     author: "John",
//     pages: 250,
//     isAvailable: false,
//     subjects: ["HTML", "CSS", "JS"]
// };
// console.log(book);


// //6 shoes purchase
// let shopping = {
//     product: "Shoes",
//     price: 1500,
//     quantity: 2,
//     discount: null,
//     sizes: ["S", "M", "L"]
// };
// console.log(shopping);


// //7 hospital
// let hospital = {
//     name: "City Hospital",
//     doctors: 15,
//     emergency: true,
//     timings: "24 hours",
//     treatment: function() {
//         console.log("Treatment is available");
//     }
// };
// console.log(hospital);
// hospital.treatment();


// //8 movie details
// let movie = {
//     name: "KGF",
//     rating: 9,
//     language: "Kannada",
//     isReleased: true,
//     actors: ["Yash", "Srinidhi"],
//     details: function() {
//         console.log("Movie details displayed");
//     }
// };
// console.log(movie);
// movie.details();


// //9 teacher
// let teacher = {
//     name: "Pallavi",
//     age: 30,
//     subject: "python",
//     isTeaching: true,

//     teaching: function() {
//         console.log("Teacher is teaching");
//     }
// };
// console.log(teacher);
// teacher.teaching();


// //10 fruit
// let fruit = {
//     name: "Apple",
//     price: 100,
//     color: "Red",
//     isFresh: true,
// };
// console.log(fruit);


// Accessing the objects
// 1 way using dot notataion
// let xyz={
//     name:"kavya",
//     age:23,
//     education:"MCA",
//     flag: true,
// }
// console.log(xyz.name);
// console.log(xyz.age);

//2
// let userinformation = {
//     "name%^": "kavya",
//     "Is LoggedIn": true,
//     age: 23,

//     reading: function () {
//         console.log("kavya is reading");

//     },
//     sleeping: function () {
//         console.log("kavya is sleeping");


//     },
//     favcolors: ["blue", "black", "red"],
//     address: {
//         city: "bagalkot",
//         pincode: 587122
//     }
//     7:"favnumber",

// }
// let key='name'
// userinformation.reading()
// console.log(userinformation.favcolors);
// console.log(userinformation.favcolors[1]);
// console.log(userinformation.address.pincode);

// 1 dynamic accessing
// console.log(userinformation["age"]);
// console.log(userinformation[key]);
// console.log(userinformation.key);

//2 if we have space it cannot be accseesd
// console.log(userinformation["Is LoggedIn"]);

// //3 special characters can be accessed
// console.log(userinformation.name%*);
// console.log(userinformation["name%^"]);

// //4 numbers can be  accsessed
// console.log(userinformation["7"]);

//------------CRUD OPERATIONS------------------------------//
//creating
// let userdata={
//     name:"kavya",
//     age:23,
//     flag:true
// }
// //adding
// userdata.luckyno='6'
// console.log(userdata);

// //updating
// userdata.age=90
// console.log(userdata);

// //deleting
// delete userdata.flag
// console.log(userdata);


//-----------------Methods of object---------------------------//

let userdata={
    name:"kavya",
    age:23,
    flag:true
}
//1.keys()
// console.log(Object.keys(userdata));

//2.values()
// console.log(Object.values(userdata));

//3.entries()
// console.log(Object.entries(userdata));
let newdataformate=Object.entries(userdata)
console.log(newdataformate);

//4.fromentries()
console.log(Object.fromEntries(newdataformate));
