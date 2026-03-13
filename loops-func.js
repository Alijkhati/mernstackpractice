const products=[
    {
        name:'Product 1',
        price:1000,
        discount:10,
    },
    {
        name:'Product 2',
        price:1500,
        discount:5,
    },
    {
        name:'Product 3',
        price:2000,
        discount:20,
    },
    {
        name:'Product 4',
        price:200,
        discount:20,
    },
]

//Array

//foreach loop
//const loopFun=()=>{}
//products.forEach(loopFun)

//products.forEach(function(){});
const result=products.forEach((productInfo)=>{
    productInfo.disAmt=productInfo.price*productInfo.discount /100;
    productInfo.afterDis=productInfo.price-productInfo.disAmt
    return productInfo;
});
let prodList=[];
products.forEach((val)=>{
    if(val.price>1000){
        prodList.push(val)
    }
})
// console.log(products)
console.log(result)


// let prodList=products.filter(val)=> val.price>1000;
//map  =>
// const result=products.map((productInfo)=>{
//     productInfo.disAmt=productInfo.price*productInfo.discount /100;
//     productInfo.afterDis=productInfo.price-productInfo.disAmt
//     return productInfo
// });
// console.log(products)
// console.log(result)