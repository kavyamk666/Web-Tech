//json.stringify()

let userinfo={
    first_name:"somu",
    last_name:"raj",
    height:180,
    age:23,
    flag:false
}

let JSONData=JSON.stringify(userinfo)
console.log(JSONData);
// console.log(typeof JSONData);
// console.log(JSONData.first_name);

//JSON.parse()-------which helps to convert Json data to javascript object
let convertdata=JSON.parse(JSONData)
console.log(convertdata);




