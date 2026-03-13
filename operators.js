/**
 a) Arithmetic or mathemantical operator
    +, -,*,/,%
b) Asiignment operator
    =,+=,-=,/=,*=
c)String/concatination Operator
    +
d) Comparison opertor
    <,>,<=,>=.\,==,===
    !==,!=
e)Logical Operator
    &&,||,!
f)Conditional operators(VVI React)
    - single line if-else statement'
    (exp) ? ......true : ......false;
g)Nullish colleaching operator
    const data = value ?? defaultValue
h)Template Literal
    `${js code}`
i) Destructor
    //array or object
j) Spread and Rest
    ...
* */
let name="alij"
let template=  `Dear ${name}`
console.log(template)


let a=10
let b =2
console.log(a+b)


//increment or decrement operator
a++
console.log(a)

console.log(a++)            //print value 11 and then increments
console.log(++a)            //First increments and then print

//Assignment operator
let c=a+=2
console.log(c)


//Comparision operator
console.log(a<b);
console.log(a>b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b);
console.log(a===b);


//Concatination operator
let firstName= "alij"
let lastName= "khati"
console.log(firstName +" " ,lastName)

//logical operator
//  	&&
//      ||
//      !

//Conditional operator
let age=10
let canVote=(age>=20) ? "Can Vote" : "Cannot vote"
console.log(canVote)


//Nullist Coleasing operator
const value=null ?? 10  //10
const value1=0 ?? 10  //0
const value2=0 || 10  //10   0=>falsey value

//truthy or falsey
//false, 0, null, undefined ,'',NAN, or any varibale with these values


console.log(value)
console.log(value1)
console.log(value2)


//optional value'
//object

let userData={
    name:""

}
console.log(userData?.name)     //value   /undefined

const flowers=['rose','lotus','sunflower']

//Arrray destructure
let[flower1,flower2,flower3]=flowers
console.log(flower1)
console.log(flower2)
console.log(flower3)

let userInfo ={
    fullName:'alij',
    phone:'9867863371',
    email:'alizkhati@gmail.com',

}

//object destructure
//fullName:userFullName alias assigning variable into other name
  const  {fullName:userFullName,phone,...userInfoLeft}=userInfo
  console.log(userFullName)
  console.log(phone)


  // deep copy and shallow copy

//shallow copy
const userInfoObj=userInfo
userInfoObj.fullName="value Updated"
console.log(userInfo)


//deep copy
const jsonstr=JSON.stringify(userInfo)  //object=> json string
const userInfoObj1=JSON.parse(jsonstr) //json string => object
userInfoObj1.fullName="value Updated1"
console.log(userInfo)

//spread operator
const userInfoObj2={...userInfo}
userInfoObj2.fullName="value Updated1"
console.log(userInfo)


//bitwise operator
// &, |
// 4-0100  &
// 5-0101
//   0100
console.log(4 & 5)  //4
console.log(4 |5)  //5

//template literal
const counter=10
let emailTemplate=` Dear ${userFullName},
You have ${counter} notifications.`

console.log(emailTemplate)

//control statements
// if else
//else-if
//switch-case
//loops