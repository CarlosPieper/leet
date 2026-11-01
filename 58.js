/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
    let charCount = 0
    for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] == " " && charCount == 0) {
            continue;
        }
        if (s[i] == " " && charCount > 0) {
            break;
        }
        if (s[i] != " ") {
            charCount++;
        }
    }

    return charCount
};

let s = "Hello World"
console.log(lengthOfLastWord(s))