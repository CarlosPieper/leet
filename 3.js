/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
    let longest = 0
    const map = new Map()

    for (let left = 0, right = 0; right < s.length; right++) {
        let existing = map.get(s[right])
        map.set(s[right], right)
        if (existing !== undefined && existing >= left) {
            left = existing + 1
        }
        longest = Math.max(longest, right - left + 1)
    }

    return longest
}

console.log(lengthOfLongestSubstring("bbba"))
console.log(lengthOfLongestSubstring("abccdabaa"))
console.log(lengthOfLongestSubstring("bbbbb"))
console.log(lengthOfLongestSubstring("pwwkew"))