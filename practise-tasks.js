//13 12 A

// function checkTemp(temp) {
//     if (temp >= 30) {
//         const result = "Hot";
//         return result;
//     }
//     else if (temp >= 15) {
//         const result = 'Normal';
//         return result;
//     }
//     else {
//         const result = "cold";
//         return result;
//     }
// }

// console.log(checkTemp(35));

//13 2B

// const string = "1234";

// function reverseNumber(number) {
//     splittedNumber = number.toString().split('');
//     reverserdSplittedNumber = splittedNumber.reverse();
//     revNum = reverserdSplittedNumber.join('');
//     return revNum;
// }
// console.log(reverseNumber(string));

//13A

// function productOfDigits(number){
//     let num = number.toString();
//     let multiplied = 1;
//     for(let numb of num){
//         multiplied *= numb;
//     }
//     return multiplied;
// }

// console.log(productOfDigits(123))


// Task 13-3B: Odd Numbers Up To N
// Problem Statement:
// Write a function getOddNumbers that takes a number n and returns an array of all odd numbers from 1 to n (inclusive).
// Input
// Output
// 10
// [1, 3, 5, 7, 9]

// function getOddNumbers(number) {
//     const oddNumbers = [];
//     for (let i = 1; i <= number; i++); //problem here
//     if (i % 2 === 0) {
//         oddNumbers.push(i);
//     }
//     return oddNumbers;
// }

// console.log(getOddNumbers(99));


/* 
Task 13-4A: Count Vowels
Problem Statement:
Write a function countVowels that takes a string and returns how many vowels
 it contains.
 Assume the string only contains lowercase letters, no spaces.
  */


// const vowel = 'aeiou';

// function countVowel(string) {
//     const vowelArr = [];
//     const smallerString = string.toLowerCase();
//     for (let i = 0; i < string.length; i++) {
//         if (vowel.includes(smallerString[i])) {
//             vowelArr.push(string[i]);
//         }
//     }
//     return vowelArr.length;
// }

// console.log(countVowel('program'))


/* Task 13-4B: Remove First and Last Character
Problem Statement:
Write a function removeFirstAndLast that takes
 a string and returns it with the first and last character removed. */

function removeFirstAndLastString(string) {
    const arrayString = string.split('');
    const firstRemoved = arrayString.shift();
    // const bothRemoved = firstRemoved.pop();
    const result = firstRemoved; // bothRemoved.join('');
    return result;
}

console.log(removeFirstAndLastString('hello'));