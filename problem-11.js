//get the sum and avarage of an array

const array = [500, 1000, 100, 34, 42, 4, 44, 87];

function getSumAvg(array) {
    let sum = 0;
    const sumAvg = [];
    for (let number of array) {
        sum += number;
    }
    avg = sum / array.length;
    sumAvg.push(sum);
    sumAvg.push(avg);
    return sumAvg;
}

console.log(getSumAvg(array));