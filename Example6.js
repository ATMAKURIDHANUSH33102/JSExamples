const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(answer){
    const number = parseInt(answer);
    if(number > 0){
        console.log("Number is Positive");
    } else if(number < 0){
        console.log("Number is Negative");
    } else {
        console.log("Number is zero");
    }
    rl.close();
});
//for html the below code will work in the script tag it works simiral to the above code
// const number = parseInt(prompt("Enter a number: "));
// if (number > 0) {
//     console.log("The number is positive");
// }
// else if (number == 0) {
//   console.log("The number is zero");
// }
// else {
//      console.log("The number is negative");
// }