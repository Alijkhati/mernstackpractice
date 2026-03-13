const contactInfo={
    email:"alijkhati@gmail.com",
    phone:6566564654,
    address:'kathmandu',
    name:'alij'

}
//spread 
const userDetail={
    ...contactInfo
}
console.log(userDetail)

//rest operators
const {email,address,...rest}=userDetail
console.log(rest)



//control statement
//expressions or decision making statements
const age=12
let canVote;
if (age>=18){
    canVote="Yes"
}
else{
    canVote='No'
}
console.log(canVote)


//
const day='wednesday'
if (day==='friday'){
    console.log('weekend')
}
else if(day==='saturday'||day==='sunday'){
    console.log('Holiday')
}
else{
    console.log('weekday')
}
const consumedEletricity=450;
let billAmount=0
if(consumedEletricity<=50){
    billAmount=100
}
else if(consumedEletricity>50 && consumedEletricity<=100){
    billAmount=100+5*(consumedEletricity-50)
}
else if(consumedEletricity>100 && consumedEletricity<=200){
    billAmount=100+5*50+12*(consumedEletricity-100)
}
else if(consumedEletricity>200 && consumedEletricity<=300){
    billAmount=100+5*50+12*100+20*(consumedEletricity-200)
}
else if(consumedEletricity>300 && consumedEletricity<=400){
    billAmount=100+5*50+12*100+20*100+28*(consumedEletricity-300)
}
else{
    billAmount=100+5*50+12*100+20*100+28*100+35*(consumedEletricity-400)
}
console.log(billAmount)



//if a software developer earns annually 50 lakh what will be the tax amount paid by the 
//developer
const salary = 5000000;
let taxAmount = 0;

if (salary < 600000) {
    taxAmount = 0.01 * salary;
}
else if (salary <= 800000) {
    taxAmount = 0.01 * 600000 
              + 0.10 * (salary - 600000);
}
else if (salary <= 1100000) {
    taxAmount = 0.01 * 600000
              + 0.10 * 200000
              + 0.20 * (salary - 800000);
}
else if (salary <= 2000000) {
    taxAmount = 0.01 * 600000
              + 0.10 * 200000
              + 0.20 * 300000
              + 0.30 * (salary - 1100000);
}
else if (salary <= 2300000) {
    taxAmount = 0.01 * 600000
              + 0.10 * 200000
              + 0.20 * 300000
              + 0.30 * 900000
              + 0.36 * (salary - 2000000);
}
else {
    taxAmount = 0.01 * 600000
              + 0.10 * 200000
              + 0.20 * 300000
              + 0.30 * 900000
              + 0.36 * 300000
              + 0.39 * (salary - 2300000);
}

console.log("Tax Amount =", taxAmount);

//switch case
const day1="Monday";
switch(day1){
    case "Friday":
        console.log("Weekend")
        break;
     case "Saturday":
        case "Saturday":
        console.log("Holiday")
        break;
     default:
        console.log("Weekday")
         break;    

}

//loops
///Iteration
// do-while, for, for-in, for-of
//Data =>array
    //ArrayData=>  .map(), .filter(), .forEach(), .reduce()
    // map(), forEach(), for(), ...
