const array = [500, 50, 20000, 30, 124, 64];

function findTheSallest(array) {
    let smallestElement = array[0];
    for (let i = 0; i < array.length; i++) {
        currentElement = array[i];
        if (currentElement < smallestElement) {
            smallestElement = currentElement;
        }
    }
    return smallestElement;
}

console.log(findTheSallest(array));