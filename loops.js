//do-while
let i=1;
do{
    console.log(i)
    i++

}while(i<=10)


//while loop
let j=1;
while(j<=10){
    console.log(j)
    j++
}

//for loop
for(i=10;i<=20;i++){
    console.log(i)
}
//find the factorial of 10
let n=10;
let fact=1;
for(let i=1;i<=n;i++){
    fact=fact*i;

}
console.log("factorial of 10=",fact)

// sum of first 20 even numbers

let sum=0;
for(let i=2;i<=40;i+=2){
    sum=sum+i;
    
}
console.log("Sum of first 20 even numbers=",sum)

/**
 *    *    *    *    *
 *    *    *    *    *
 *    *    *    *    *
 *    *    *    *    *
 *    *    *    *    *
 

* */
for (let i=1;i<=5;i++){
    toPrint=""
    for (let j=1;j<=5;j++){
        toPrint +='*    '
    }
    console.log(toPrint)
}
/**
 
*
*    *
*    *    *
*    *    *    *
*    *    *    *    *

 */

//
for (let i=1;i<=5;i++){
    toPrint=""
    for (let j=1;j<=i;j++){
        toPrint +='*    '
    }
    console.log(toPrint)
}
console.log()
/**

*    *    *    *    *
*    *    *    *
*    *    *
*    *
*

 */
for (let i=5;i>=1;i--){
    toPrint=""
    for (let j=1;j<=i;j++){
        toPrint +='*    '
    }
    console.log(toPrint)
}

//data
//iterables ,array , objects
let products=[{
    name:'iphone 12',
    price:'120000',
    discount:10
},
{
    name:'macbook',
    price:'3000000',
    discount:7
}
]
let discountAmt=0
let afterDiscount=0

console.log(products)
let size=products.length;
for(let i=0;i<size;i++){
    
    discountAmt=products[i].price * products[i].discount/100
    afterDiscount=products[i].price-discountAmt
    products[i]['discountAmt']=discountAmt
    products[i]['afterDiscount']=afterDiscount
    console.log(products)
}

//for -in loop     => returns index
for(let i in products){    
    discountAmt=products[i].price * products[i].discount/100
    afterDiscount=products[i].price-discountAmt
    products[i]['discountAmt']=discountAmt
    products[i]['afterDiscount']=afterDiscount
    console.log(products)
}

//for -of loop   => returns value
for(let productsInfo of products){    
    productsInfo[i]['discountAmt']=productsInfo[i].price * productsInfo[i].discount/100
    productsInfo[i]['afterDiscount']=productsInfo[i].price-discountAmt
    console.log(products)
}

//coersion
let numb='123'
let num2=123
const result=+numb + +num2
console.log(result)