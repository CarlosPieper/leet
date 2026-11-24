/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    if (s.length !== t.length) {
        return false
    }

    const map = new Map()

    for (let i = 0; i < s.length; i++) {
        let count = map.get(s[i])
        map.set(s[i], count === undefined ? 1 : count + 1)
    }

    for (let i = 0; i < t.length; i++) {
        let count = map.get(t[i])
        if (count === undefined) {
            return false
        }
        if (count === 1) {
            map.delete(t[i])
        } else {
            map.set(t[i], count - 1)
        }
    }

    return map.size === 0
};

console.log(isAnagram("anagram", "nagaram"))
console.log(isAnagram("rat", "car"))
