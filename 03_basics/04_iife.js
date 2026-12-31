// Immediately Invoked Function Expressions (IIFE)


(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

// chai();    //chai doesnt exist here

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh');

