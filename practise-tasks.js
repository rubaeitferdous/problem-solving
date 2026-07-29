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
//     for (let i = 1; i <= number; i++) { 
//         if (i % 2 === 0) {
//             oddNumbers.push(i);
//         }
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

// function removeFirstAndLastString(string) {
//     const arrayString = string.split('');
//     const firstRemoved = arrayString.shift();
//     // const bothRemoved = firstRemoved.pop();
//     const result = firstRemoved; // bothRemoved.join('');
//     return result;
// }

// console.log(removeFirstAndLastString('hello'));








/* 
function add(a, b) {
 return a + b;
}
console.log(add(5)); */



/* Task 13-5A: Check for a Palindrome
Problem Statement:
Write a function isPalindrome that takes a string and returns true if it reads the same forwards and backwards, otherwise false. Assume lowercase, no spaces.
 */

/* function isPalindrome(string) {
  revStr = '';
  for (let letters of string) {
    revStr = letters + revStr;
  }
  if (revStr === string) {
    return true;
  }
  else {
    return false;
  }
}

console.log(isPalindrome('motom')); */



/* 
Task 13-5B: Find the Shortest Word in a Sentence
Matches lesson: 13-5 (String problems — split + loops)
Problem Statement:
Write a function findShortestWord that takes a sentence and returns the shortest word in it. */

/* function findTheShortestord(string) {
  splittedString = string.split(' ');
  let shortest = splittedString[0];
  for (let i = 0; i < splittedString.length; i++) {
    if (splittedString[i].length < shortest.length) {
      shortest = splittedString[i];
    }
  }
  return shortest;
}


console.log(findTheShortestord('pneu mono untra microscopic silica volcano konaosis'))
 */



/* function secoundSmallestNumber(string){
  splittedString = string.split(' ');
  let smallest = splittedString[0];
  for(let word of string){
    if(splittedString.length > word.length){
      smallest = word;
    }
  }
}
console.log(secoundSmallestNumber('you know nothing')); */

/* Task 13-6A: Find the Second Smallest Number
Problem Statement:
Write a function findSecondSmallest that takes an array of numbers and returns the second smallest distinct value. */

/* my idea
split the string
make an array containing all the array elements length
find the index of 2nd smallest number
log it in the return from splitted string */

/* function findSecondSmallest(string) {
  let strArr = string.split(' ');
  let arrOfLengths = [];
  for (let i = 0; i < strArr.length; i++) {
    arrOfLengths.push(strArr[i].length);
  }
  let organizedArrOfLengths = [];
  for let(i = 0; i < arrOfLengths.length; i++) {
    let arrElem = arrOfLengths[i];
    if (arrOfLengths[i] < arrElem) {
      organizedArrOfLengths.push(arrOfLengths[i]);
    }
  }
  console.log(organizedArrOfLengths);
}

findSecondSmallest('i sometimes hate coding but its fun'); */

/* const arr = [23, 4, 32, 5, 3425, 23, 5, 324534, 5345, 35, 534, 5, 3, 5, 324, 535, 34, 5];

function findThe2ndSmallest(array) {
  let smallest = array[0];
  let secSmallest = array[0];
  for (i = 0; i < array.length; i++) {
    if (array[i] < smallest) {
      smallest = array[i];
    }
  }
  for(let i =0; i<array.length;i++){
    if(smallest<array[i]<secSmallest){
      secSmallest = array[i];
    }
  }
  console.log(smallest);
  console.log(secSmallest);
}

findThe2ndSmallest(arr); */


/* Task 13-6B: Count Multiples of Three
Problem Statement:
Write a function countMultiplesOfThree that takes an array of numbers and returns how many of them are divisible by 3. */


/* const array = [3, 4, 6, 7, 9, 10];

function countMultiplesOfThree(array) {
  let divisibleByThree = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 3 === 0) {
      divisibleByThree.push(array[i]);
    }
  }
  return divisibleByThree.length;
}

console.log(countMultiplesOfThree(array)) */

/* Task 13-7A: Average of All Numbers
Problem Statement:
Write a function averageOfArray that takes an array of numbers and returns their average. */


/* const array = [2, 4, 6];

function avarageOfArray(array){
  let sum = array[0];
  for(let i = 1; i < array.length; i++){
    sum += array[i];
  }
  avg = sum / array.length;
  return avg;
}

console.log(avarageOfArray(array)) */

/* Task 13-7B: Keep Only Even Numbers
Problem Statement:
Write a function keepEvenNumbers that takes an array of numbers and returns a new array with only the even numbers.
Input
Output
[3, -5, 8, -1, 0]
[8, 0] */

/* const array = [3, -5, 8, -1, 0];
function keepEvenNumbers(array) {
  let evenNumbers = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      evenNumbers.push(array[i]);
    }
  }
  return evenNumbers;
}

console.log(keepEvenNumbers(array)); */


/* Task 13-8A: List an Object's Keys
Problem Statement:
Write a function listKeys that takes an object and returns an array containing its property names (keys).
Input
Output
{ name: "Sam", age: 25, city: "Dhaka" }
["name", "age", "city"] */

/* const object = { name: "Sam", age: 25, city: "Dhaka" };
function listKeys(object) {
  const keys = [];
  for (let key in object) {
    keys.push(key);
  }
  return keys;
}

console.log(listKeys(object)); */

/* Task 13-8B: Get a Value or a Default
Problem Statement:
Write a function getValueOrDefault that takes an object, a key name, and a default value, and returns the object's value for that key if it exists, otherwise the default value.
Input
Output
person, key "age", default 0
25
person, key "grade", default "N/A"
"N/A"
 */
/* let object = [person, key "age", default 0
25]
function getValueOrDefault(object, keyName, defaultValue){

} */

/* 13-10D: Invert an Object
Problem Statement: Write a function invertObject that takes an object with unique values and returns a new object where each original value becomes a key, and each original key becomes its value.
Input
Output
{ a: 1, b: 2, c: 3 }
{ 1: "a", 2: "b", 3: "c" } */
/* let obje = { a: 1, b: 2, c: 3 };
function invertObj(object) {
  let invObj = {};
  for (let keys of object) {
    invObj.object[keys] = keys;
  }
  return invObj;
}

console.log(invertObj(obje)); */

// rotate the array bu one position

/* const array = [2, 3, 4, 5, 1];

function rotArr1(array){
  array.unshift(array[array.length - 1]);
  array.pop();
  return array;
}
console.log(rotArr1(array)); */