// Problem 14: You are given an object containing information about a student.

// ---- Tasks ----
// Print all keys.
// Print all values.
// Print each key-value pair.
// name: Utsho
// age: 26
// university: DIU
// department: CSE

// Count the total number of properties in the object.
// Check if the ob contains a property named "email".

// function checkEmail(object) {
//     if (object.includes('email')) {
//         return true;
//     }
//     else {
//         return false;
//     }
// }
// console.log(checkEmail(student));


//---- Expected input:
//  const student = {
//   name: "Utsho",
//   age: 25,
//   university: "DIU",
//   department: "CSE",
// };

// -----------------------------

//---- Expected output:
// name age university department

// Utsho 26 DIU CSE

// name: Utsho
// age: 26
// university: DIU
// department: CSE

// Total Properties: 4
// Has Email: false


//keys

// function keys(object) {
//     keys = Object.keys(object);
//     return keys;
// }
// console.log(keys(student));

//values


// function values(object) {
//     keys = Object.values(object);
//     return keys;
// }

// console.log(values(student));


//number of properties


// function numberOfProperties(object) {
//     numberOfObj = object.length;
//     return numberOfObj;
// }
// console.log(numberOfProperties(student));




// function getKeys(obj){
//     for(let key in obj){
//         console.log(key);
//     }
// }
// getKeys(student);

// function getValues(obj){
//     for(let key in obj){
//         console.log(obj[key]);
//     }
// }
// getValues(student);

//keys and values

// function getValuesAndKeys(obj) {
//     let value = [];
//     for (let key in obj) {
//         value.push(obj[key]);
//     }
//     return value.join(' ');
// }
// console.log(getValuesAndKeys(student));



// function hasEmail(obj){
//     if('email' in obj){
//         return true;
//     }
//     else{
//         return false;
//     }
// }

// console.log(hasEmail(student));


const student = {
    name: "Utsho",
    age: 25,
    university: "DIU",
    department: "CSE",
    email: 'utso@programminghero.com'
}

function getInfo(obj) {
    for (let key in obj) {
        console.log(key, ":", obj[key]);
    }
}

getInfo(student);