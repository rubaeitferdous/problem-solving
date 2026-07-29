// loop through numbers from 1 to n
// if a number is divisible by 3, print Fizz
// if divisible by 5, print Buzz
// if divisible by both, print FizzBuzz
// otherwise print the number itself

// function loopToNumber(number) {
//     const results = [];

//     for (let i = 1; i <= number; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             results.push('FizzBuzz');
//         }
//         else if (i % 3 === 0) {
//             results.push('Fizz');
//         }
//         else if (i % 5 === 0) {
//             results.push('Buzz');
//         }
//         else {
//             results.push(i);
//         }
//     }
//     return results;
// }

// console.log(loopToNumber(22));




function loopToNumber(number) {
    for (let i = 1; i <= number; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(i, 'FizzBuzz')
        }
        else if (i % 3 === 0) {
            console.log(i, 'Fizz')
        }
        else if (i % 5 === 0) {
            console.log(i, 'Buzz')
        }
        else {
            console.log(i)
        }
    }
}

console.log(loopToNumber(22));