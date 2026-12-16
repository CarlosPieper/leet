/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
    if (s2.length < s1.length) {
        return false
    }

    let s1FrequencyMap = new Map(), s2FrequencyMap = new Map()

    for (let i = 0; i < s1.length; i++) {
        s1FrequencyMap.set(s1[i], 1 + (s1FrequencyMap.get(s1[i]) || 0))
        s2FrequencyMap.set(s2[i], 1 + (s2FrequencyMap.get(s2[i]) || 0))
    }

    const mapEquals = () => {
        for (let key of s1FrequencyMap.keys()) {
            let s1Count = s1FrequencyMap.get(key)
            let s2Count = s2FrequencyMap.get(key)
            if (s2Count != s1Count) {
                return false
            }
        }
        return true
    }

    if (mapEquals()) {
        return true
    }

    for (let left = 0, right = s1.length; right < s2.length; right++) {
        s2FrequencyMap.set(s2[right], 1 + (s2FrequencyMap.get(s2[right]) || 0))
        while (right - left + 1 > s1.length) {
            let newCount = s2FrequencyMap.get(s2[left]) - 1
            if (newCount < 1) {
                s2FrequencyMap.delete(s2[left++])
            } else {
                s2FrequencyMap.set(s2[left++], newCount)
            }
        }
        if (!mapEquals()) {
            continue
        }
        return true
    }
    return false
};

console.log(checkInclusion("ba", "eidbaooo"))
console.log(checkInclusion("ab", "eidboaoo"))
console.log(checkInclusion("adc", "dcda"))