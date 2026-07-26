//return all the even numbers and their sum.

const numbers = [122, 123, 12, 4, 1234, 23, 4123, 5, 325, 3245, 342, 5, 345, 4123, 4, 1234, 2354, 1, 435, 13];

function getEven(array) {
    evenNum = [];
    for (let num in array) {
        if (num % 2 === 0) {
            evenNum.push(num);
        }
    }
    return evenNum;
}
console.log(getEven(numbers));



function getEvenNumAvg(array) {
    let evenNumSum = 0;
    for (let num of array) {
        evenNumSum += num;
    }
    let avg = evenNumSum / array.length;
    return avg;
}

console.log(getEvenNumAvg(numbers));


