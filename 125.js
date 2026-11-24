/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    let i = 0, j = s.length - 1
    while (i < j) {
        while (i < j && !isAlnum(s[i])) i++
        while (i < j && !isAlnum(s[j])) j--
        if (s[i].toLowerCase() != s[j].toLowerCase()) {
            return false
        }
        i++
        j--
    }

    return true
};

const isAlnum = c => {
    const code = c.charCodeAt(0)
    return (code >= 48 && code <= 57)   // 0-9
        || (code >= 65 && code <= 90)   // A-Z
        || (code >= 97 && code <= 122)  // a-z
}

console.log(isPalindrome("A man, a plan, a canal: Panama"))
console.log(isPalindrome("race a car"))
console.log(isPalindrome(" "))