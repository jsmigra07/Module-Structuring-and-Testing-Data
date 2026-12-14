// A set of words can be grouped together in different cases.

// For example, "hello there" in snake case would be written "hello_there"
// UPPER_SNAKE_CASE means taking a string and writing it in all caps with underscores instead of spaces.

// Implement a function that:

// Given a string input like "hello there"
// When we call this function with the input string
// it returns the string in UPPER_SNAKE_CASE, so "HELLO_THERE"

// Another example: "lord of the rings" should be "LORD_OF_THE_RINGS"

// You will need to come up with an appropriate name for the function
// Use the MDN string documentation to help you find a solution
// // This might help https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase


const UPPER_SNAKE_CASE  = string => {
    // string = string.toUpperCase().split(' ').join('_');
    string = string.toUpperCase().replaceAll(' ', '_');

    return string;
}

console.log(UPPER_SNAKE_CASE ("hello there"));

// https://stackoverflow.com/questions/52963900/convert-different-strings-to-snake-case-in-javascript
// // 1. toUpperCase(): Converts every letter to uppercase → "HELLO WORLD"
// 2. .split(' '): Breaks the string apart at every space into an array → ["HELLO", "WORLD"]
// 3. .join('_'): Glues the array items back together with underscores → "HELLO_WORLD"
