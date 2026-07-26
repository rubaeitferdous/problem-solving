//filter numebrs greater than a value

const array = [1, 2, 10, 5, 50, 600, 200];

function getAllTheBiggerNumbers(array, number) {
    const arrayOfBiggerNumbers = [];
    for (const num of array) {
        if (num > number) {
            arrayOfBiggerNumbers.push(num);
        }
    }
    return arrayOfBiggerNumbers;
}

console.log(getAllTheBiggerNumbers(array, 10));