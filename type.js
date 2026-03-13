//Generator functions
//lazy return    ==> this means ot returns one value at a time
function* genId(){       //* is used is function to make generator
    let i=1;
    while(true){          
        yield i++         // yield is similar to return but incase of genarator
    }
}
const id=genId();
console.log(id.next().value)
console.log(id.next().value)




//clouser
// const fun1 =()=>{
//     const x=10;
//     const fun2 =()=>{
//         console.log('I am inside fun1',x)
//     }
// }


// call back function
const fun1=(cb)=>{
    console.log('i am inside fun1')
    cb()        //fun2
}
const fun2=()=>{
    console.log('i am inside fun2')
}
const fun3=(cb)=>{
    console.log('i am inside fun3')
    cb()        //fun2
}
fun1(fun2)
fun3(fun2)

//file handling
// .write(..(err,succ))
// .listen(port,host,(err))
// .request(,,(err,response))