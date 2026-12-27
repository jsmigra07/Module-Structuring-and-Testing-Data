// In Sprint-1, there is a program written in interpret/to-pounds.js

// You will need to take this code and turn it into a reusable block of code.
// You will need to declare a function called toPounds with an appropriately named parameter.

// You should call this function a number of times to check it works for different inputs

// const penceString = "399p"; 

// function penceToPounds (penceString) {
       
// const penceString = "399p";
// console.log(penceString);

// const penceStringWithoutTrailingP = penceString.substring(
//   0,
//   penceString.length - 1
// );
// console.log(penceStringWithoutTrailingP);

// const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");
// console.log(paddedPenceNumberString)

// const pounds = paddedPenceNumberString.substring(
//   0,
//   paddedPenceNumberString.length - 2
// );
// console.log(pounds)

// const pence = paddedPenceNumberString
//   .substring(paddedPenceNumberString.length - 2)
//   .padEnd(2, "0");
// console.log(pence);

// console.log(`£${pounds}.${pence}`);

function penceToPounds (penceString) {
  const penceStringWithoutTrailingP = penceString.substring(
    0,
    penceString.length - 1);

  const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");
  
  const pounds = paddedPenceNumberString.substring(
   0,
  paddedPenceNumberString.length - 2);

  const pence = paddedPenceNumberString
   .substring(paddedPenceNumberString.length - 2)
   .padEnd(2, "0");

return `£${pounds}.${pence}`

}
// console.log(penceToPounds("399p"));
// console.log(penceToPounds("50p"));
console.log(penceToPounds("3678p"));


// https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions