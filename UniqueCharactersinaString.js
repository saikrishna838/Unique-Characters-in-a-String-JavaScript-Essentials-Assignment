// Unique Characters in a String



// Given a string myString as an input, write a JS program to find the unique characters in the myString and log an array containing the unique characters in myString in the console.
// Quick Tip
//    You can use the array method indexOf().
// Input
//    The input will be a single line containing a string
//    myString
// Output
//    The output should be a single line containing an array of unique characters






"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

/* Please do not modify anything above this line */

function main() {
  const myString = readLine();
  const result = [];
  
  for (let i = 0; i < myString.length; i++) {
      const char = myString[i];
      if(result.indexOf(char) === -1) {
          result.push(char);
      }
  }
console.log(result)

}
