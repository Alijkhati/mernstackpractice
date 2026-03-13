/* data types
 a) primitive data types
 string, number, boolean, null, undefined, symbol
 b) non-primitive data types
 array, object, function,json,toon
*/


//Primitive data types
//String, 

let name="John";

//preformatted string
let a=`alij
khati`;
console.log(name);
console.log(a);

console.log(typeof name);
console.log(typeof a);
//numbers

let n=10
let m=18.22;
let o=1e23;
let c=Infinity;
let d=NaN;
 console.log(typeof n);
 console.log(typeof m);

 console.log(typeof o);
 console.log(typeof c);
console.log(typeof d);

// boolean
let i=true;
let j=false;

//null
let k=null;

//undefined(default in javascript)
let l;
//after value assignment, the variable will be allocated memory

//symbol always creates a unique value(least used datatype)
let e=Symbol("id");
let f=Symbol("id");

console.log(e==f);   //false 


//Derived data types

//array
let g=['value','value2']
let h =new Array()
console.log(typeof g)
console.log(typeof h)

//Object/ JSON(Universal data type)
let aa={
    key:"value",
    key:"value2"
}
console.log(aa)

aa[e]='Value1'
aa[f]='Value2'

console.log(aa[e]) //value1
console.log(aa[f])  //value2

//user information
let myProfile={
    name:'alij',
    number:999
}


//functions

const dd= function(){}
const ss =() =>{}

//create a js object for storing a product information

let product = {
    name:'pen',
    price:200,
    discount:10,
    catewgory:"stationary",
    description:"used to write something",
    brand:"camel"
}
console.log(product)
console.log(product["name"])


// object of object
// discount:{
//     type:"percent",

// }

const data=[] //array
const data1={}  //array

const dataJsn=JSON.stringify(data)          //string
console.log(typeof dataJsn)         //string
const dataConv =JSON.parse(dataConv)  //array
