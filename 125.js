/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    s = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (let i = 0; i < Math.ceil(s.length / 2); i++) {
        let j = s.length - 1 - i
        if (j <= i) {
            return true
        } else if (s[i] !== s[j]) {
            return false
        }
    }

    return true
};

console.log(isPalindrome("A man, a plan, a canal: Panama"))
console.log(isPalindrome("race a car"))
console.log(isPalindrome(" "))