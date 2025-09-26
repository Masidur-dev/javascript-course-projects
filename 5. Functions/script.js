// function myFunction(){
//     console.log("lorem jfhkj kajfikj");
//     console.log("jfui jafui kiaji kjfoi");
//     console.log("lorem jfhkj kajfikj");
//     console.log("jfui jafui kiaji kjfoi");

// }

// myFunction();
// myFunction();

//  function myFunction(msg){    // parameter >> input
// console.log(msg);

// }
// myFunction("i love js"); // argument

// function sum (x, y){
//     // local variables >> scope
//     s = x + y ;
//     console.log(x);
//     return s;

// }

// let val = sum(3, 4);
// console.log(val);

// MODERN JS >>> ARROW FUNCTION

// const arrowSum = (a, b) => {
//   console.log(a+b);

// };

// const arrowMul = (a, b) => {
//     // console.log(a*b);

//     return a*b;

// }

// function countVowels(str) {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
  
// }


// const countVow = (str) => {

//     let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;

// }



// for each method

// let nums = [2, 3, 4, 5, 6, 75 ];

//    nums.forEach((num) => {
    // console.log(num * num ); // num**2
    
// });

// let calculateSquare = (num) => {
//     console.log(num * num);
    
// }

// nums.forEach(calculateSquare);



// let marks = [99, 97, 94, 96, 43, 56, 78 , 80];

// let toppers = marks.filter((val) =>{
//     return val > 90;
// });

// console.log(toppers);





// let n = prompt("enter a number: ");

// let arr = [];

// for(let i=1; i<=n ; i++ ){
//     arr[i-1] = i;
// }

// console.log(arr);

// let sum = arr.reduce((res, curr) => {
//     return res + curr;
// } );

// console.log( "sum =", sum);

// let factorial = arr.reduce((res, curr) => {
//     return res * curr;
// } );

// console.log("factorial=", factorial);



