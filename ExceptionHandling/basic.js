// The try statement defines the code block to run (to try). The catch statement defines a code block to handle any error. The finally statement defines a code block to run regardless of the result. The throw statement defines a custom error. Both catch and finally are optional, but you must use one of them.

// import { error } from "console"

// import { error } from "console"

// const a = 0; 
// const b = 0;
// let c ; 
// try{
//     if (a === 0 && b === 0) {
//         throw; 
//     }      
// }

// catch(err){
//     console.log(err);
//     console.log(c);
// }
// finally{ 
    
// } 

/////

// this is excaption handling in javascript 

// fetch("https://api.github.com/users").then(json => {
//     const data = json.json()
// }).then(data => {
//     console.log(data)    
// }).catch(error); {

// }.finally {

// }


/////

// try {
//     const data = await fetch("https://api.github.com/users"); 
// } 
// catch(err){

// }
// finally{

// }

////////////


// try, catch, finally 

// try {
//     // code that may throw an error 
//     let result = riskyFunction(); 
//     console.log(result);
// } catch (error) {
//     // handle the error 
//     console.error("somthing went wrong: ", error.message);
// } finally {
//     // Always runs (optional) 
//     console.log("Cleanup code runs here.")  
// }

// 

// Example 1: Handling a runtime error

// try {
//     let num = 10 / 0; 
//     console.log("Number", num);

//     // This will throw an error 
//     console.log(undefinedVariable); 
// } catch(err) {
//     console.log("Error caught", err.message)
// }

// ////////


// Example 2: Throwing your own errors


function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed!");
    }
    return a / b; 
}

try {
    console.log(divide(10, 0));
} catch (err) { // catch is a keyword // and error is a parameter  
    console.log("Custom Error:", err.message);
}





