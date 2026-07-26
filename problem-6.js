//count vowels in a string

// function countVowel(string) {
//     string.toLowerCase();
//     vowels = [];
//     arrOfString = string.split("");
//     if (arrOfString.includes("a")) {
//         vowels.push('a');
//     }
//     if (arrOfString.includes("e")) {
//         vowels.push('e');
//     }
//     if (arrOfString.includes("i")) {
//         vowels.push('i');
//     }
//     if (arrOfString.includes("o")) {
//         vowels.push('o');
//     }
//     if (arrOfString.includes("u")) {
//         vowels.push('u');
//     }
//     return vowels.length;
// }

// console.log(countVowel("Programming Hero"))

function countVowel(string) {
    const str = string.toLowerCase();
    const vowels = "aeiou";
    let vowelsInTheString = [];
    for (let i = 0; i <= str.length; i++) {
        if (vowels.includes(str[i])) {
            vowelsInTheString.push(str[i]);
        }
    }
    // return vowelsInTheString;
    return vowelsInTheString.length;
}

console.log(countVowel("Programming Hero"))