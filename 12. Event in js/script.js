// 1. Event Handlers>>
// onclick , onload, onmousehover, onkeypress , onkeydown 

// function onClickfunc() {
//     console.log("The box has been clicked");
    
// }

// const keyPressEvent = () =>{
//     console.log("The has been hitted");
    
// }


// const onKeyUP = () =>{
//     console.log("on key up");
    
// }

// const onKeyDown = () =>{
//     console.log("on key down");
    
// }


// function firstFuncCall(){
//     console.log("func 1");
    
// }

// function secFuncCall(){
//     console.log("func 2");
    
// }


// 2. Event Listerns

const box1 = document.getElementById('box-1');
box1.addEventListener('click', (event)=> {
    console.log("box");
    
})

const cont = document.getElementById('cont');
box1.addEventListener('click', (event)=> {
    console.log("container");
    
},true)



// box1.addEventListener('click', ()=> {
//     console.log("click has been triggerd - 2");
    
// })


