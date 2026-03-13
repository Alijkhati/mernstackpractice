//function
    //function name shoukld be unique
    // must start with albhabet and should be alphanumeric
    // can use only _ underscore as a special character in the function
    // always use relevant name 
    // function might or mightnot receive parameters or arguments
        // => the scope of parameter is always block(functional)
    // a function might have return statement
    // a function can accept anything anything as an input parameter and can return anything as a output(response)


    //1
console.log(addTwoNumbers(10,25))   //hoisting
function addTwoNumbers(a,b)    //yeti bela parameters
{
    return a+b;   //return
}
let result= addTwoNumbers(10,20)   //yeti khera arguments
console.log(result)


//2
function abc(a,b)
{
    console.log(a+b)  //not return
}
let result2= abc(14,20)
console.log(result2)  //undefined


//3) Arrow functions
// console.log(addTwoNumbs(2,4))   //error =>not hoisting
const addTwoNumbs=(a,b)=>{
    return a+b;
}

// develop a function to get the sum of n natural number
//i.e if n=5 => 1+2+3+4+5=15
function sumNaturalNumb(n)
{
    let sum=0
    for (let i=1;i<=n;i++)
    {
        sum=sum+i 
    }
    return sum
}
let result3=sumNaturalNumb(10)
console.log(result3)

// Using arrow function
const sumOfN =(n)=>{
    let sum=0;
    for (let i=1;i<=n;i++)
        {
            sum=sum+i 
        }
        return sum

}
console.log(sumOfN(5))


//
function abc1(a,b)
{
    return a+b // number+ undefined =Nan
}
let result4= abc1(14)
console.log(result4)  //NaN

//default parameter
function abc2(a,b=0)
{
    return a+b // 14
}
let result5= abc2(14)
console.log(result5)  //14

//
function abc3()
{
    return a+b // 30
}
let a=10  //global scope
let b=20  //global scope
let result6= abc3()
console.log(result6)  //30

//General function
// function functionName(para1,para2){
//     //body
//     //optional return
// }

//arrow function
// const/var/let functionName=(para1,para2)=>{
    //body
//     //optional return
// }

//general assignment to variable,no hoisting
// const/var/let functionName=function(para1,para2){
    //body
      //optional return
// }

//object assigment
// const/var/let objectName={
//function functionName(para1,para2){
// }
// }
//call
//objectName.functionName(arg1,arg2)


//Clouser,Callback,Promise    => explain