//find the largest number in an array

const array = [500, 50, 20000, 30, 124, 64];

function findTheLargest(array) {
    let largestElement = array[0];
    for (let i = 0; i < array.length; i++) {
        currentElement = array[i];
        if (currentElement > largestElement) {
            largestElement = currentElement;
        }
    }
    return largestElement;
}

console.log(findTheLargest(array))