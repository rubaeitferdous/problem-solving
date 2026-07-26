// check if the number is even or odd.

function evenOdd(number) {
    if (number % 2 === 0) {
        const result = 'The number is even.';
        return result;
    }
    else {
        const result = 'The number is odd.';
        return result;
    }
}

let number1 = evenOdd(22);
console.log(number1);

let number2 = evenOdd(23);
console.log(number2);