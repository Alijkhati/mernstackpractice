//sum of elements of munb array
let numb =[1,2,3,4,5,6,7,8,9,10]
let sum=0;
numb.forEach((val)=>{
    sum=sum+val
    
});
console.log(sum)



//numb.reduce((acc,curr,index)=>{
    // }


// reduce
// flat expecated result:[1,2,3,4,5,6,7,8,9,10]

let numb1 = [[1,2],[2,3],[4,5],[6,7],[8,9]];

const result = numb1.reduce((acc, curr) => {
    return acc.concat(curr);
}, []);

console.log(result);


//IIFE function
const func =()=>{};

(() =>{
    console.log('I am always triggred')
})();


