//1 .by using single quote
// let name='kavya'
// console.log(name);
// console.log(typeof name);

// 2. by using double quotes
// let name="kavya"
// console.log(name);
// console.log(typeof name);

// 3. by using backtick or template literal
// let name=`kavya`
// console.log(name);
// console.log(typeof name);

//Examples
// let first_name="kavyanjali"
// let last_name="kuri"
// console.log("my first name is " +first_name + " and my last name is "+last_name);
// console.log("my full name is "+(first_name+last_name));

//By using backtick
//${}-string interpolation
// console.log(`my first name is  ${first_name}  and my last name is ${last_name}`);
// console.log(`my full name is ${first_name+last_name}`);

//&
// let str=new String("javascript")
// console.log(str);
// console.log(typeof str);


//&length
// let data="kavya"
// console.log(data.length);
// console.log(data[0]);
// console.log(data[data.length-1]);

//STATIC METHODS
//fromcharcode
// let str=String.fromCharCode(75,97,118,121,97,110,106,97,108,105)
// console.log(str);


//fromcodepoint
// let str=String.fromCodePoint(128528)
// console.log(str);

//raw
// let str=String.raw`hello\n"@1324kavya`
// console.log(str);

//INSTANCE METHOD
// 1. at()
// let str='Nirmala'
// console.log(str.at(0));
// console.log(str.at(-1));


// 2. charAt()
// let str='Nirmala'
// console.log(str.charAt(0));
// console.log(str.charAt(-1));

// 3. charCodeAt()
// let str='Nirmala'
// console.log(str.charCodeAt(0));

// 4. concat()
// let str1="hello"
// let str2="kavya"
// let newStr=str1.concat(" " ,str2)
// console.log(newStr);

// 5. includes()
// let str="javascript is a wonderful language"
// console.log(str.includes('is',2)); //2 refers for starting index
// console.log(str.includes('is',15));
// console.log(str.includes('idis'));


// 6. indexOf()
// let str="javascript is wonderful language"
// console.log(str.indexOf("j"));
// console.log(str.indexOf("a",5));


//LastIndexOf()
// let data="somu raj"
// console.log(data.lastIndexOf("o"));

// let data="somu rajo"
// console.log(data.lastIndexOf("o"));

// let data="smu"
// console.log(data.lastIndexOf("o"));



// 8. Split(separator,limit)
// let str="javascript is a wonderful language"
// console.log(str.split(" "));
// console.log(str.split(""));
// console.log(str.split("",5));
// console.log(str.split("i"));
// console.log(str.split("a"));


// 9. toUpperCase()
// let str="javascript is a wonderful language"
// console.log(str.toUpperCase());

// 10. toLowerCase()
// let str="Javascript is a Wonderful Language"
// console.log(str.toLowerCase());

// 11. toLocalUpperCase()
// 12. toLocalLowerCase()

// 13. trim()
// let str="    javascript is a wonderful language    "
// console.log(str.length);
// console.log(str.trim());
// console.log(str.trim().length);


// 14.trimeStart
// let str="                javascript is a wonderful language"
// console.log(str.trimStart());


// 15. trimEnd()
// let str="     javascript is a wonderful language             "
// console.log(str.length);
// console.log(str.trimEnd());
// console.log(str.trimEnd().length);

// 16. startWith()
// let link="https://www.google.com"
// console.log(link.startsWith("https"));
// console.log(link.startsWith("htps"));


// 17. endWith()
// let data="image.jpg"
// console.log(data.endsWith("jpg"));
// console.log(data.endsWith("png"));


// 18.repeat
// let str=" kavya "
// console.log(str.repeat(5));

// 19.padStart()
// let str="kavya"
// console.log(str.padStart(10,'k'));

// 20. padEnd()
// let str="kavya"
// console.log(str.padEnd(10,'k'));

// 21. replace() only first occurance will be effected
// let data= "kavyanjali"
// console.log(data.replace("a","n"));

// let data= "kavya"
// console.log(data.replace("ka","ba"));

// 22. ReplaceAll()
// let data= "kavyanjali"
// console.log(data.replaceAll("a","n"));

// 23. toString()
// let data=new String("hello")
// console.log(data);
// console.log(typeof data);
// console.log(typeof data.toString());


//24. slice() and Substring()
// let str="javascript is wonderful language"
// console.log(str.slice(4));
// console.log(str.slice(-19));
// console.log(str.slice(11,22));
// console.log(str.slice(-15,-7));
// console.log(str.slice(22,11));
// console.log(str.slice(-7,-15));


//Substring
// let str="javascript is wonderful language"
// console.log(str.substring(4));
// console.log(str.substring(-19));
// console.log(str.substring(11,22));
// console.log(str.substring(-15,-7));
// console.log(str.substring(22,11));
// console.log(str.substring(-7,-15));

//Problems
// 1. count the letters in the given string without using length method
// let data="javascript is wonderful language"
// let count=0
// for(i=0;i<data.length;i++)
// {
//     count++;
// }
// console.log("length",count);


//without using length
// let data="javascript is wonderful language"
// let count=0
// let i=0
// for(let i in data)
// {
//     count++;
// }
// console.log(count);


// count of vowels
// let data="javascript is wonderful language"
// let count=0
// for(let i in data)
// {
//     if(data[i]=='A' || data[i]=='E' || data[i]=='I' || data[i]=='O' || data[i]=='U'|| data[i]=='a' || data[i]=='e'||data[i]=='i'||data[i]=='o'||data[i]=='u' )
//     {
//         count++
//     }

// }
// console.log("vowels",count);

// count of vowels using method

// let data="javascript is wonderful language"
// let count=0
// for(i=0;i<data.length;i++)
// {
//     if("aeiou".includes(data[i]) )
//     {
//         count++
//     }

// }
// console.log("vowels",count);

//first char to uppercase
// let data="javascript is wonderful language"
// console.log(data.charAt(0).toUpperCase()+data.slice(1));

//remove the space
let data="javascript is wonderful language"
// console.log(data.split(" ").join(""));
console.log(data.replaceAll(" ",'').trim());




