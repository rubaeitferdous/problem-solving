// sum of a range of numbers (0~n)

function sum(n) {
    let sumTotal = 0;
    for (let i = 0; i <= n; i++) {
        sumTotal += i;
    }
    return sumTotal;
}

console.log(sum(28));