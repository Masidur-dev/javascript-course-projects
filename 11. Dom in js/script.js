// console.log(document.body);

const bodyBackground = document.body;

// bodyBackground.style.backgroundColor = "green"; 

//  1st approach>>
// const box4 = document.getElementById('box-4');
// console.log(box4);

//  2nd approach>>
// const div= document.getElementsByTagName('div');
// console.log(div);

// const h1= document.getElementsByTagName('h1');
// console.log(h1);



// 3rd approach>>

// const boxes = document.getElementsByClassName('box');
// console.log(boxes);


// Modifying html elements >>>>>>

// const box1 = document.getElementById('box-1')
// box1.innerHTML = "<h2> m rahaman </h2> <p>lorem</p>";
// box1.innerText = "mr. m";

//  in signle line>>>

// document.getElementById('box-1').innerText = " mraha ki";

// document.getElementById('p').innerText = " masud";


// const box1 = document.getElementById('box-1');
// box1.style.backgroundColor="yellow";


// const box2 = document.getElementById('box-2');
// box2.classList.add('circle');

// const box3 = document.getElementById('box-3');
// box3.classList.remove('circle');


// const boxes = document.getElementsByClassName('box');

// for(let i=0; i<boxes.length; i++){
//     boxes[i].classList.add('circle')
// } 

// box3.classList.remove('box');


// Creating a new element 

// 1st is get to the access
// 2nd is the contens 
// 3rd is appenidng

const newPara = document.createElement('p');
newPara.innerText = "This is our new para";


const cont = document.getElementById('cont');
cont.appendChild(newPara);


newPara.classList.add('box');
newPara.classList.add('circle');

