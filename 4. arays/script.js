// let marks = [97, 87, 75, 49, 13,95];
// console.log(marks);
// console.log(marks.length);



// let heros = [ "ironman" , "thor" , "spiderman", "antman"];
// console.log(heros);
// console.log(heros.length);


// loops >>> iterable (strings , objects, arrays)



// let heros = [ "ironman" , "thor" , "spiderman", "antman"];

// for (let i=0; i<heros.length; i++){
//     console.log(heros[i]);
    
// }




// let cities = ["dehi", "mumbai", "kolkata", "bengalor", "kochi"];

// for(let city of cities){
//     console.log(city.toUpperCase());
    
// }



// let marks = [85, 97, 44 , 37, 76, 60];
// let sum = 0;

// for (let val of marks){
//     sum += val;
// }
// let avg = sum / marks.length;
// console.log(`avg marks of the class = ${avg}`);


// let items = [250, 645, 300, 900, 50];

// let i = 0;

// for(let val of items){
//     // console.log(`value at index ${i} = ${val}`);
//     let offer = val/10;
//     items [i] = items[i] - offer;
//     console.log(`val after offer = ${items[i]}`);
//     i++;
    
    
// }


// for(let i = 0; i<items.length; i++){
//     let offer = items[i]/10;
//     items[i] -= offer;
// }

// console.log(items);



// let foodItems = ["apple" , "banana", "meat" , "fish" ];

// console.log(foodItems);

// foodItems.push("burger", "paneer", "chhota pav");
// console.log(foodItems);

// let deletedItems = foodItems.pop();
// console.log(foodItems);

// console.log(deletedItems);


// console.log(foodItems.toString());

// let marks = [23, 45 , 35, 64, 46, 80];




// let marvelHeros = ["ironman", "spiderman", "thor"];

// let dcHeros = ["batman", "superman"];

// let desiHeros = ["minnal murali ", "krish"]

// let heros = marvelHeros.concat(dcHeros , desiHeros);
// console.log(heros);


// let marvelHeros = ["ironman", "spiderman", "thor" , "antman ", "dr strnage"];

// let val = marvelHeros.shift();

// console.log(val);


// console.log(marvelHeros);

// console.log(marvelHeros.slice(1, 3));


// let arr = [1, 2 , 3 , 4 ,5 , 6, 7];

// arr.splice(2,2, 101, 102);



// add element>>>

// arr.splice(2, 0 , 105);

// delet element>>>

// arr.splice(3,1);

// replace element 

// arr.splice(3,1, 106);
// arr.splice(4);
// console.log(arr);

let companies = ["bloomberg" , "microsoft", "uber", "google" , "ibm" , "netflix"];


// companies.shift();

// companies.splice(2,1, "ola")
companies.push("Amazon");
console.log(companies);





