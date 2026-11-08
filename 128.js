/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
    if (!nums || nums.length == 0) {
        return 0
    }

    const set = new Set(nums)

    let longest = 1

    for (const num of set) {
        if (set.has(num - 1)) {
            continue
        }

        let seq = 1
        while (set.has(num + seq)) {
            seq++
        }
        longest = Math.max(longest, seq)
    }

    return longest
};


let nums = [0, -1]
console.log(longestConsecutive(nums))