//loop through objects

let monitor = {
    color: 'black',
    brand: 'LG',
    display: 'oled',
    size: 'something'
}

// function loopThroughObject(array) {
//     let objKeys = Object.keys(array);
//     let objValues = Object.values(array);
//     console.log(objKeys, ':', objValues);
// }

// loopThroughObject(monitor);

function loopThroughObject(array) {
    let objKeys = Object.keys(array);
    let objValues = Object.values(array);
    // console.log(objKeys)

    for (let i = 0; i < objKeys.length; i++) {
        // let key = objKeys[i];
        console.log(objKeys[i], ':', objValues[i]);
    }
}


loopThroughObject(monitor);