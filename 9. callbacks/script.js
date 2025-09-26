function getCandies (callback1){
    setTimeout(() => {
        const Candies = "🍬";
        console.log("In our getCandies method", Candies);
        callback1(Candies);
        // return Candies;
        
    }, 3000);
}

// console.log(getCandies());

getCandies((Candies)=>{
   console.log("here is our candy ", Candies);
   
})
