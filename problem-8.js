//count word in a sentance

function countWord(string) {
    const array = string.split(' ');
    const numberOfWord = array.length;
    return numberOfWord;
}

console.log(countWord('my name is jhankar mahbub'));