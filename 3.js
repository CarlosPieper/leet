/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
    let uniqueMap = new Map()
    let longestCount = 0
    let currentCount = 0
    
    for (let left = 0, right = 0; right < s.length; right++) {
        let valueInMap = uniqueMap.get(s[right])
        uniqueMap.set(s[right], right)
        if (valueInMap === undefined || valueInMap < left) {
            currentCount++
            continue;
        }
        longestCount = Math.max(longestCount, currentCount)
        left = valueInMap + 1
        currentCount = (right - left) + 1
    }

    return currentCount > longestCount ? currentCount : longestCount
}

console.log(lengthOfLongestSubstring("abccdabaa"))
console.log(lengthOfLongestSubstring("bbbbb"))
console.log(lengthOfLongestSubstring("pwwkew"))