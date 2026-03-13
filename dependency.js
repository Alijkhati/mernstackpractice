//clouser

const foo = ()=>{
    return 1;
}
const bar = (a)=>{
    if(a>0){
        return 'positive';
    }else{
        return 'negative';
    }
}
let result=foo();
const barResult=bar(result);
console.log(barResult);



//function within a function
