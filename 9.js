/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
    let reversed = 0;
    const xCopy = x;
    while (x > 0) {
        let digit = x % 10;
        x = Math.floor(x / 10)
        reversed = reversed * 10 + digit
    }

    return reversed == xCopy
};


let x = 121
console.log(isPalindrome(x))