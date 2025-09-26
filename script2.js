// 1. Airthmetic operators >>>

// let a = 5;
// let b = 2;

// console.log(" a =", a, " b =", b);

// console.log(" a+b =" , a + b );
// console.log(" a-b =" , a - b );
// console.log(" a*b =" , a * b );
// console.log(" a/b =" , a / b );
// console.log(" a%b =" , a % b );
// console.log(" a**b =" , a ** b );


// unary operators...

// let a = 5;
// let b = 2;

// console.log(" a =", a, " b =", b);

// console.log("a++ =", a++);
// console.log(a);

// console.log("++ a =" , ++a);



// console.log("a-- = " , a--);
// console.log(a);

// console.log("-- a =" , --a);





// 2. Assignment Operators

// let a = 5;
// let b = 2;

// a += 4;   //a = a+4
// console.log("a = ", a); //9

//  logical operators>>>

// let a = 6;
// let b = 5;

// let cond1 = a > b; // true
// let cond2 = b === 5; // ture

// console.log("cond1 && codn2 = " ,  a < b && a === 6 );

// console.log("cond1 || codn2 = " ,  a < b || a === 6 );  //  ||>> the pipe sign



// console.log("!(6<5) =  " ,  !(a ===6) );





// >>>Conditional statements 


// let age = 16;

// if (age >= 18) {
//     console.log("You can vote");
    
// }

// if ("age<18") {
//     console.log("You cannot vote");
    
// }


// let mode = "dark";
// let color;


// if (mode === "dark") {
//     color = "black";
// } else{
//     color = "white"
// }

// if( mode === "light") {
//     color = "white";
// }

// console.log(color);



// let age = 19;

// if (age >= 18) {
//     console.log("You can vote");
    
// }else{
//      console.log("You cannot vote");
// }

//  odd or even

// let num = 11;

// if (num % 2 === 0) {
//     console.log("num, is even");

    
// }else{
//     console.log(num, "is odd");
    
// }



// if else if 

// let mode = "pink";
// let color;

// if (mode === "dark"){
//     color = "black";
// }else if (mode === "blue") {
//     color = "blue";

// }else if (mode === "pink") {
//     color = "pink";

// }else {
//     color = "light";

// }

// console.log(color);



// let num = prompt ("enter a number:" );

// if(num % 5 === 0) {
//     console.log(num, "is multiple of 5");
    
// }else{
//     console.log(num, "is not a multiple of 5");
    
// }


let score = prompt("Enter Your Score  (0 - 100)");
let grade ;


if(score >= 90 && score <= 100) {
    grade = "A";
}else if(score >= 70 && score <= 89){
    grade = "B";
}else if(score >= 60 && score <= 69){
    grade = "C";

}else if(score >= 50 && score<= 59){
    gradea = "D" ;

}else {
    (score >= 0 && score <= 49) 
    grade = "F";

}

console.log("The grade was", grade);

