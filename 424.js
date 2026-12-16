/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    if (s.length < 2) {
        return s.length
    }

    let countMap = new Map()
    let left = 0
    let maxSum = 0
    for (let right = 0; right < s.length; right++) {
        countMap.set(s[right], 1 + (countMap.get(s[right]) || 0))
        while (((right - left + 1) - Math.max(...countMap.values())) > k) {
            countMap.set(s[left], countMap.get(s[left]) - 1)
            left++
        }
        maxSum = Math.max(maxSum, right - left + 1)
    }
    return maxSum
};

console.log(characterReplacement("ABAB", 2))
console.log(characterReplacement("AABABBA", 1))
console.log(characterReplacement("ABAB", 0))
console.log(characterReplacement("BAAAB", 2))