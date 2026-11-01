/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
    let prefix = strs[0];
    let shortest = strs[0].length
    for (let i = 0; i < strs.length; i++) {
        if (strs[i].length <= shortest) {
            shortest = strs[i].length
            prefix = strs[i]
        }
    }

    for (let i = 0; i < strs.length; i++) {
        for (let x = 0; x < shortest; x++) {
            if (strs[i][x] != prefix[x]) {
                prefix = strs[i].slice(0, x)
                break;
            }
        }
    }

    return prefix
};

let strs = ["flower", "flow", "flight"]
console.log(longestCommonPrefix(strs))