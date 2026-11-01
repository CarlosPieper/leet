/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
    for (let i = 0; i <= haystack.length - needle.length; i++) {
        if (haystack[i] != needle[0]) {
            continue;
        }
        let x;
        for (x = 1; x < needle.length; x++) {
            if (haystack[i + x] != needle[x]) {
                break;
            }
        }
        if (x == needle.length) {
            return i;
        }
    }

    return -1
};

let haystack = "sadbutsad", needle = "sad"
console.log(strStr(haystack, needle))