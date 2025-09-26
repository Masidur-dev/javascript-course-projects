// let btn1 = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("Handler1");
//     let a = 25;
//     a++;
//     console.log(a);
// };

// btn1.onclick = () => {
//     console.log("Handler2");
    
// };

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX , clientY);
    
    
// };


// btn1.addEventListener("click", (evt) =>{
//     console.log("button1 was clicked - handlear1");
//     // console.log(evt);
//     // console.log(evt.type);    
// });



// btn1.addEventListener("click", (evt) =>{
//     console.log("button1 was clicked - handler2");
// }); 

// const hanlders3 =  (evt) =>{
//     console.log("button1 was clicked - handler3");
// }; 

// btn1.addEventListener("click" ,hanlders3);


// btn1.addEventListener("click", (evt) =>{
//     console.log("button1 was clicked - handler4");
// }); 


// btn1.removeEventListener("click",  hanlders3);





// let div = document.querySelector("div");
// div.onmouseover = (evt) => {

//     // console.log("you are div inside");  
    
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX , clientY);

// };



let modeBtn = document.querySelector("#mode");
let currMode = "light";
let body = document.querySelector("body")

modeBtn.addEventListener("click", () => {
    // console.log("you are trying to change mode");   
    if (currMode === "light") {
        currMode = "dark";
        // document.querySelector("body").style.backgroundColor = "black";
        body.classList.add("dark");
        body.classList.remove("light");
    }else{
        currMode = "light";
        // document.querySelector("body").style.backgroundColor = "white";
        body.classList.add("light");
        body.classList.remove("dark");
    }


    console.log(currMode);
    
});


