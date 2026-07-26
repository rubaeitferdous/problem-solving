//reverse a string


// strArr = string.split("");
// revStrArr = strArr.reverse();
// revStr = revStrArr.join("");
// console.log(revStr);

// function revAString(string) {
//     strArr = string.split("");
//     revStrArr = strArr.reverse();
//     revStr = revStrArr.join("");
//     return revStr;
// }

// console.log(revAString("Programming"))

function reverseAString(string) {
    let letter = '';
    for (let i = 0; i < string.length; i++) {
        letter = string[i] + letter;
    }
    return letter;
}

console.log(reverseAString("Programming"))