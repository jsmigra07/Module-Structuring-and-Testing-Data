// Predict and explain first...

// Why will an error occur when this program runs?
// =============> Like the previous key error the variable convertToPercentage has already been declare 
//on top of the function. So when you redeclare decimalNumber with const it got an error. 
// Try playing computer with the example to work out what is going on

// function convertToPercentage(decimalNumber) {
//   const decimalNumber = 0.5;
//   const percentage = `${decimalNumber * 100}%`;

//   return percentage;
// }

// console.log(decimalNumber);

// =============> if you remove "const" in  decimalNumber = 0.5; 
// then console.log(convertToPercentage(decimalNumber)); you will get decimalNumber is not defined
// since you declare it inside the function it only exist there 
//remove the decimalNumber = 0.5 inside the function and declare it outside in the console log
// Finally, correct the code to fix the problem
// =============> write your new code here
function convertToPercentage(decimalNumber) {

  const percentage = `${decimalNumber * 100}%`;

  return percentage;
}

console.log(convertToPercentage(0.5));
