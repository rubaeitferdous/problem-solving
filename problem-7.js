//check if the tring is a palindrome

function checkPalindrome(string) {
    revString = '';
    for (let i = 0; i < string.length; i++) {
        revString = string[i] + revString;
    }
    if (revString === string) {
        return true;
    }
    else {
        return false;
    }
}

console.log(checkPalindrome("madam"));