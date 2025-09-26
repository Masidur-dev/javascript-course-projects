
const tcicket = new Promise(function (resolve, reject){
    const isBoarded = false;
    if(isBoarded){
        resolve("you are eligible to onboard")
    }else{
        reject("you are not eligible to onboard")
    }
})

tcicket.then((data)=> {
    console.log("Wohoo", data);    
}).catch((data)=>{
    console.log("Oh no ", data);
}).finally(()=>{
    console.log("this will be executed all time");
})